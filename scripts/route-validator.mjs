import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const CYAN = '\x1b[36m';
const BOLD = '\x1b[1m';
const RESET = '\x1b[0m';

function formatLoc(rootDir, loc) {
  const rel = path.relative(rootDir, loc.file).replace(/\\/g, '/');
  return `${rel}:${loc.line}:${loc.col}`;
}

function resolveImportPath(specifier, importerDir, rootDir) {
  let baseTarget;
  if (specifier.startsWith('@/')) {
    baseTarget = path.join(rootDir, 'src', specifier.slice(2));
  } else if (specifier.startsWith('@global/')) {
    baseTarget = path.join(
      rootDir,
      'src/components/~global',
      specifier.slice('@global/'.length)
    );
  } else if (specifier.startsWith('.')) {
    baseTarget = path.resolve(importerDir, specifier);
  } else {
    return null;
  }

  const candidates = [
    baseTarget,
    `${baseTarget}.ts`,
    `${baseTarget}.tsx`,
    `${baseTarget}.js`,
    `${baseTarget}.vue`,
    path.join(baseTarget, 'index.ts'),
    path.join(baseTarget, 'index.js'),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return baseTarget;
}

function inspectRouterAst(filePath, code, rootDir, nameLocations, issues) {
  const sourceFile = ts.createSourceFile(
    filePath,
    code,
    ts.ScriptTarget.ES2020,
    true
  );

  const getLoc = (node) => {
    const pos = sourceFile.getLineAndCharacterOfPosition(node.getStart());
    return {
      file: filePath,
      line: pos.line + 1,
      col: pos.character + 1,
    };
  };

  const visit = (node) => {
    if (
      ts.isPropertyAssignment(node) &&
      ((ts.isIdentifier(node.name) && node.name.text === 'name') ||
        (ts.isStringLiteral(node.name) && node.name.text === 'name')) &&
      ts.isStringLiteral(node.initializer)
    ) {
      const routeName = node.initializer.text;
      const list = nameLocations.get(routeName) ?? [];
      list.push(getLoc(node));
      nameLocations.set(routeName, list);
    }

    if (
      ts.isSpreadAssignment(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'adminPermissionMeta'
    ) {
      issues.push({
        type: 'INVALID_META_SPREAD',
        message:
          '`...adminPermissionMeta` disebar tanpa dipanggil. Gunakan `...adminPermissionMeta("kode.permission")` atau `...adminPrivateMeta`.',
        locations: [formatLoc(rootDir, getLoc(node))],
      });
    }

    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const spec = node.moduleSpecifier.text;
      const resolved = resolveImportPath(spec, path.dirname(filePath), rootDir);
      if (resolved && !fs.existsSync(resolved)) {
        issues.push({
          type: 'MISSING_COMPONENT_FILE',
          message: `File import "${spec}" tidak ditemukan.`,
          locations: [formatLoc(rootDir, getLoc(node.moduleSpecifier))],
        });
      }
    }

    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments.length === 1 &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      const arg = node.arguments[0];
      const spec = arg.text;
      const resolved = resolveImportPath(spec, path.dirname(filePath), rootDir);
      if (resolved && !fs.existsSync(resolved)) {
        issues.push({
          type: 'MISSING_COMPONENT_FILE',
          message: `Komponen lazy-load "${spec}" tidak ditemukan.`,
          locations: [formatLoc(rootDir, getLoc(arg))],
        });
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
}

export function validateProjectRoutes(rootDir) {
  const issues = [];
  const nameLocations = new Map();
  const moduleCache = new Map();
  const nodeRequire = createRequire(path.join(rootDir, 'package.json'));

  const loadTsModule = (filePath) => {
    const normalized = path.normalize(filePath);
    const cached = moduleCache.get(normalized);
    if (cached) {
      return cached.exports;
    }

    if (normalized.endsWith('.vue')) {
      const stub = {
        default: { name: path.basename(normalized, '.vue') },
      };
      moduleCache.set(normalized, { exports: stub });
      return stub;
    }

    const code = fs.readFileSync(normalized, 'utf-8');
    inspectRouterAst(normalized, code, rootDir, nameLocations, issues);

    const transpiled = ts.transpileModule(code, {
      fileName: normalized,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    });

    const mod = { exports: {} };
    moduleCache.set(normalized, mod);

    const customRequire = (specifier) => {
      const resolved = resolveImportPath(
        specifier,
        path.dirname(normalized),
        rootDir
      );
      if (resolved) {
        if (!fs.existsSync(resolved)) {
          return { default: { name: 'MissingComponentStub' } };
        }
        return loadTsModule(resolved);
      }
      return nodeRequire(specifier);
    };

    const sandbox = {
      exports: mod.exports,
      module: mod,
      require: customRequire,
      __filename: normalized,
      __dirname: path.dirname(normalized),
      Promise,
    };

    vm.runInNewContext(transpiled.outputText, sandbox, { filename: normalized });
    return mod.exports;
  };

  const routesEntry = path.join(rootDir, 'src/router/routes.ts');
  let routes = [];

  try {
    const exported = loadTsModule(routesEntry);
    routes = exported.default ?? [];
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    issues.push({
      type: 'VUE_ROUTER_ERROR',
      message: `Gagal memuat definisi route (src/router/routes.ts): ${msg}`,
    });
    return { issues, routeCount: 0 };
  }

  let routeCount = 0;
  const seenNames = new Map();

  const joinRoutePath = (parentPath, childPath) => {
    if (childPath.startsWith('/')) return childPath;
    if (!childPath) return parentPath || '/';
    const cleanParent = parentPath.endsWith('/')
      ? parentPath.slice(0, -1)
      : parentPath;
    return `${cleanParent}/${childPath}` || '/';
  };

  const walkRoutes = (records, parentPath, ancestorNames) => {
    for (const record of records) {
      routeCount += 1;
      const fullPath = joinRoutePath(parentPath, record.path);
      const nextAncestors = [...ancestorNames];

      if (record.name !== undefined) {
        const nameStr = String(record.name);
        const locs = (nameLocations.get(nameStr) ?? []).map((l) =>
          formatLoc(rootDir, l)
        );

        if (ancestorNames.includes(nameStr)) {
          issues.push({
            type: 'ANCESTOR_DUPLICATE_NAME',
            message: `Route "${nameStr}" (path: "${fullPath}") ditambahkan sebagai child dari parent route dengan nama yang sama ("${nameStr}"). Nama route harus unik dan child tidak boleh memakai nama ancestor-nya.`,
            locations: locs,
          });
        } else if (seenNames.has(nameStr)) {
          issues.push({
            type: 'DUPLICATE_NAME',
            message: `Nama route "${nameStr}" duplikat (dipakai di path "${seenNames.get(nameStr)}" dan "${fullPath}"). Setiap route name harus unik.`,
            locations: locs,
          });
        } else {
          seenNames.set(nameStr, fullPath);
        }

        nextAncestors.push(nameStr);
      }

      const hasComponent =
        'component' in record && Boolean(record.component);
      const hasComponents =
        'components' in record && Boolean(record.components);
      const hasRedirect = 'redirect' in record && Boolean(record.redirect);
      const hasChildren =
        Array.isArray(record.children) && record.children.length > 0;

      if (!hasComponent && !hasComponents && !hasRedirect && !hasChildren) {
        const label =
          record.name !== undefined
            ? `name: "${String(record.name)}"`
            : `path: "${fullPath}"`;
        issues.push({
          type: 'EMPTY_ROUTE',
          message: `Route (${label}) tidak memiliki component, redirect, maupun children.`,
        });
      }

      if (Array.isArray(record.children) && record.children.length > 0) {
        walkRoutes(record.children, fullPath, nextAncestors);
      }
    }
  };

  walkRoutes(routes, '', []);

  try {
    const vueRouter = nodeRequire('vue-router');
    vueRouter.createRouter({
      history: vueRouter.createMemoryHistory(),
      routes,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const alreadyCovered = issues.some(
      (i) =>
        i.type === 'ANCESTOR_DUPLICATE_NAME' && msg.includes('same name')
    );
    if (!alreadyCovered) {
      issues.push({
        type: 'VUE_ROUTER_ERROR',
        message: `Vue Router createRouter error: ${msg}`,
      });
    }
  }

  return { issues, routeCount };
}

export function formatRouteIssues(issues) {
  const lines = [
    `\n${RED}${BOLD}✖ [route-checker] Ditemukan ${issues.length} error pada konfigurasi Vue Router:${RESET}`,
  ];

  issues.forEach((issue, idx) => {
    lines.push(`  ${RED}${idx + 1}. [${issue.type}]${RESET} ${issue.message}`);
    if (issue.locations && issue.locations.length > 0) {
      for (const loc of issue.locations) {
        lines.push(`     ${YELLOW}→ ${loc}${RESET}`);
      }
    }
  });

  lines.push('');
  return lines.join('\n');
}

export function routeValidatorPlugin() {
  let rootDir = process.cwd();
  let isBuild = false;

  const runCheck = (server) => {
    const { issues, routeCount } = validateProjectRoutes(rootDir);

    if (issues.length > 0) {
      const formatted = formatRouteIssues(issues);
      console.error(formatted);

      if (server) {
        const plainMsg = issues
          .map(
            (i, idx) =>
              `${idx + 1}. [${i.type}] ${i.message}${
                i.locations?.length ? `\n   -> ${i.locations.join('\n   -> ')}` : ''
              }`
          )
          .join('\n\n');

        server.ws.send({
          type: 'error',
          err: {
            message: `[route-checker] Vue Router Error:\n\n${plainMsg}`,
            stack: issues[0]?.locations?.join('\n') ?? '',
            plugin: 'vite-route-validator',
          },
        });
      }
    } else {
      console.log(
        `${CYAN}[route-checker]${RESET} ${GREEN}✓ ${routeCount} routes tervalidasi tanpa error.${RESET}`
      );
    }

    return issues;
  };

  return {
    name: 'vite-route-validator',
    configResolved(config) {
      rootDir = config.root;
      isBuild = config.command === 'build';
    },
    buildStart() {
      if (!isBuild) return;
      const issues = runCheck();
      if (issues.length > 0) {
        this.error(
          issues.map((i) => `[${i.type}] ${i.message}`).join('\n')
        );
      }
    },
    configureServer(server) {
      server.httpServer?.once('listening', () => {
        runCheck(server);
      });
    },
    handleHotUpdate({ file, server }) {
      const normalized = file.replace(/\\/g, '/');
      if (normalized.includes('/src/router/')) {
        runCheck(server);
      }
    },
  };
}

const currentFile = fileURLToPath(import.meta.url);
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(currentFile)
) {
  const { issues, routeCount } = validateProjectRoutes(process.cwd());
  if (issues.length > 0) {
    console.error(formatRouteIssues(issues));
    process.exit(1);
  } else {
    console.log(
      `${CYAN}[route-checker]${RESET} ${GREEN}✓ ${routeCount} routes tervalidasi tanpa error.${RESET}`
    );
  }
}
