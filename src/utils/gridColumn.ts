/**
 * Resolves form field column width classes cleanly across both
 * legacy Bulma `.columns` containers (during transition) and
 * Tailwind CSS `grid grid-cols-12` containers.
 *
 * Accepts legacy Bulma values ('is-12', 'is-6', 'is-4', 'is-3', 'is-2', 'is-half', etc.)
 * as well as native Tailwind grid classes ('col-span-12 md:col-span-6').
 */
const BULMA_TO_TAILWIND_COL: Record<string, string> = {
  'is-12': 'col-span-12',
  'is-full': 'col-span-12',
  'is-10': 'col-span-12 md:col-span-10',
  'is-9': 'col-span-12 md:col-span-9',
  'is-8': 'col-span-12 md:col-span-8',
  'is-7': 'col-span-12 md:col-span-7',
  'is-6': 'col-span-12 md:col-span-6',
  'is-half': 'col-span-12 md:col-span-6',
  'is-5': 'col-span-12 md:col-span-5',
  'is-4': 'col-span-12 md:col-span-4',
  'is-one-third': 'col-span-12 md:col-span-4',
  'is-3': 'col-span-12 sm:col-span-6 lg:col-span-3',
  'is-one-quarter': 'col-span-12 sm:col-span-6 lg:col-span-3',
  'is-2': 'col-span-6 sm:col-span-4 lg:col-span-2',
  'is-1': 'col-span-4 lg:col-span-1',
};

export function resolveFieldColumnClass(columnClass?: string): string {
  if (!columnClass || !columnClass.trim()) {
    return 'column col-span-12';
  }

  const tokens = columnClass.trim().split(/\s+/);
  const mapped: string[] = ['column'];
  let hasTailwindSpan = false;

  for (const token of tokens) {
    if (token.includes('col-span-')) {
      hasTailwindSpan = true;
      mapped.push(token);
    } else if (BULMA_TO_TAILWIND_COL[token]) {
      mapped.push(token, BULMA_TO_TAILWIND_COL[token]);
      hasTailwindSpan = true;
    } else {
      mapped.push(token);
    }
  }

  if (!hasTailwindSpan) {
    mapped.push('col-span-12');
  }

  return mapped.join(' ');
}
