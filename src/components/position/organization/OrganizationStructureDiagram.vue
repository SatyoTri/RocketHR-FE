<template>
  <section class="organization-diagram">
    <div class="columns is-multiline is-align-items-flex-end mb-3">
      <SingleSelect
        v-model="companyId"
        label="Company"
        url="/api/hcadmin/companies"
        label-key="name"
        value-key="id"
        placeholder="All companies"
        column-class="is-4"
        :searchable="true"
      />

      <div class="column is-4">
        <label class="label compact-label">Search organization</label>
        <SearchInput
          v-model="searchTerm"
          placeholder="Search by name or code..."
          @search="expandSearchMatches"
        />
      </div>

      <div class="column is-4">
        <label class="checkbox active-filter">
          <input v-model="activeOnly" type="checkbox" />
          Active organizations only
        </label>
      </div>
    </div>

    <div class="diagram-toolbar is-flex is-flex-wrap-wrap is-align-items-center mb-3">
      <div class="buttons are-small mb-0">
        <Button
          color="secondary"
          size="small"
          :icon-left-component="Expand"
          :disabled="!tree.length"
          @click="expandAll"
        >
          Expand All
        </Button>
        <Button
          color="secondary"
          size="small"
          :icon-left-component="Collapse"
          :disabled="!tree.length"
          @click="collapseAll"
        >
          Collapse All
        </Button>
        <Button
          color="secondary"
          size="small"
          :icon-left-component="ZoomOut"
          :disabled="zoom <= MIN_ZOOM"
          aria-label="Zoom out"
          @click="changeZoom(-10)"
        />
        <span class="zoom-label">{{ zoom }}%</span>
        <Button
          color="secondary"
          size="small"
          :icon-left-component="ZoomIn"
          :disabled="zoom >= MAX_ZOOM"
          aria-label="Zoom in"
          @click="changeZoom(10)"
        />
        <Button color="secondary" size="small" @click="resetZoom">
          Reset Zoom
        </Button>
        <Button
          v-if="focusedRootId"
          color="secondary"
          size="small"
          :icon-left-component="NavArrowLeft"
          @click="resetFocus"
        >
          Full Structure
        </Button>
      </div>
      <div class="diagram-toolbar-end">
        <Button
          color="secondary"
          size="small"
          :icon-left-component="Refresh"
          :loading="loading"
          aria-label="Refresh organization structure"
          @click="loadTree"
        />
      </div>
    </div>

    <div v-if="loading" class="diagram-loading">
      <div v-for="item in 3" :key="item" class="diagram-skeleton-card">
        <span class="skeleton-line is-short"></span>
        <span class="skeleton-line"></span>
        <span class="skeleton-line is-short"></span>
      </div>
    </div>

    <EmptyState
      v-else-if="!visibleTree.length"
      title="No organization structure found"
      description="Try changing the company, active filter, or search term."
    />

    <div
      v-else
      ref="viewport"
      class="diagram-viewport"
      :class="{ 'is-panning': isPanning }"
      @pointerdown="startPan"
      @pointermove="pan"
      @pointerup="endPan"
      @pointercancel="endPan"
    >
      <div class="diagram-canvas" :style="{ zoom: zoom / 100 }">
        <ul class="organization-tree">
          <OrganizationStructureNode
            v-for="node in visibleTree"
            :key="node.id"
            :node="node"
            :is-root="true"
            :expanded-ids="expandedIds"
            :search-term="searchTerm"
            @toggle="toggleNode"
            @focus="focusSubtree"
            @detail="openDetail"
          />
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import {
  Collapse,
  Expand,
  NavArrowLeft,
  Refresh,
  ZoomIn,
  ZoomOut,
} from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import EmptyState from '@/components/~global/error/EmptyState.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import {
  getOrganizationSubtree,
  getOrganizationTree,
} from './organization.service';
import type { OrganizationTreeNode } from './organization';
import OrganizationStructureNode from './OrganizationStructureNode.vue';
import { useNotify } from '@/composables/notify';

const MIN_ZOOM = 50;
const MAX_ZOOM = 150;

const router = useRouter();
const { notify } = useNotify();
const companyId = ref<string | null>(null);
const activeOnly = ref(false);
const searchTerm = ref('');
const tree = ref<OrganizationTreeNode[]>([]);
const expandedIds = ref<Set<string>>(new Set());
const focusedRootId = ref<string | null>(null);
const loading = ref(false);
const zoom = ref(100);
const viewport = ref<HTMLElement | null>(null);
const isPanning = ref(false);
let pointerStartX = 0;
let pointerStartY = 0;
let scrollStartLeft = 0;
let scrollStartTop = 0;

const errorMessage = (error: unknown, fallback: string) => {
  if (error instanceof Error) return error.message;
  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error.message;
  }
  return fallback;
};

const visibleTree = computed(() => {
  const keyword = searchTerm.value.trim().toLocaleLowerCase();
  if (!keyword) return tree.value;

  const filterNodes = (
    nodes: OrganizationTreeNode[]
  ): OrganizationTreeNode[] =>
    nodes.flatMap((node) => {
      const children = filterNodes(node.children ?? []);
      const code = node.organizationCode ?? node.code ?? '';
      const matches = `${node.name} ${code}`
        .toLocaleLowerCase()
        .includes(keyword);
      if (!matches && !children.length) return [];
      return [{ ...node, children: matches ? node.children : children }];
    });

  return filterNodes(tree.value);
});

const collectExpandableIds = (
  nodes: OrganizationTreeNode[],
  ids = new Set<string>()
): Set<string> => {
  nodes.forEach((node) => {
    if (node.children.length) ids.add(node.id);
    collectExpandableIds(node.children, ids);
  });
  return ids;
};

const setInitialExpansion = (nodes: OrganizationTreeNode[]) => {
  expandedIds.value = new Set(
    nodes.filter((node) => node.children.length).map((node) => node.id)
  );
};

const findSearchAncestors = (
  nodes: OrganizationTreeNode[],
  keyword: string,
  expanded: Set<string>
): boolean => {
  let containsMatch = false;
  nodes.forEach((node) => {
    const childContainsMatch = findSearchAncestors(
      node.children ?? [],
      keyword,
      expanded
    );
    const code = node.organizationCode ?? node.code ?? '';
    const matches = `${node.name} ${code}`
      .toLocaleLowerCase()
      .includes(keyword);
    if (childContainsMatch || (matches && node.children.length)) {
      expanded.add(node.id);
    }
    containsMatch ||= matches || childContainsMatch;
  });
  return containsMatch;
};

const expandSearchMatches = () => {
  const keyword = searchTerm.value.trim().toLocaleLowerCase();
  if (!keyword) return;
  const nextExpanded = new Set<string>();
  findSearchAncestors(tree.value, keyword, nextExpanded);
  expandedIds.value = nextExpanded;
};

watch(searchTerm, expandSearchMatches);

const loadTree = async () => {
  loading.value = true;
  focusedRootId.value = null;
  tree.value = [];
  try {
    tree.value = await getOrganizationTree(companyId.value, activeOnly.value);
    setInitialExpansion(tree.value);
    if (searchTerm.value) expandSearchMatches();
  } catch (error) {
    notify({
      type: 'error',
      message: errorMessage(error, 'Failed to load organization structure.'),
    });
    console.error(error);
  } finally {
    loading.value = false;
  }
};

watch([companyId, activeOnly], () => {
  void loadTree();
});

const focusSubtree = async (organizationId: string) => {
  loading.value = true;
  tree.value = [];
  focusedRootId.value = null;
  try {
    const subtree = await getOrganizationSubtree(
      organizationId,
      activeOnly.value
    );
    tree.value = [subtree];
    focusedRootId.value = organizationId;
    setInitialExpansion(tree.value);
    if (searchTerm.value) expandSearchMatches();
    viewport.value?.scrollTo({ left: 0, top: 0 });
  } catch (error) {
    notify({
      type: 'error',
      message: errorMessage(error, 'Failed to load organization subtree.'),
    });
    console.error(error);
  } finally {
    loading.value = false;
  }
};

const resetFocus = () => {
  void loadTree();
};

const toggleNode = (organizationId: string) => {
  const nextExpanded = new Set(expandedIds.value);
  if (nextExpanded.has(organizationId)) {
    nextExpanded.delete(organizationId);
  } else {
    nextExpanded.add(organizationId);
  }
  expandedIds.value = nextExpanded;
};

const expandAll = () => {
  expandedIds.value = collectExpandableIds(tree.value);
};

const collapseAll = () => {
  expandedIds.value = new Set();
};

const changeZoom = (change: number) => {
  zoom.value = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom.value + change));
};

const resetZoom = () => {
  zoom.value = 100;
  viewport.value?.scrollTo({ left: 0, top: 0 });
};

const openDetail = (organizationId: string) => {
  router.push({
    name: 'organization-detail',
    params: { id: organizationId },
  });
};

const startPan = (event: PointerEvent) => {
  if (event.button !== 0 || (event.target as HTMLElement).closest('button')) {
    return;
  }
  const element = event.currentTarget as HTMLElement;
  isPanning.value = true;
  pointerStartX = event.clientX;
  pointerStartY = event.clientY;
  scrollStartLeft = element.scrollLeft;
  scrollStartTop = element.scrollTop;
  element.setPointerCapture(event.pointerId);
};

const pan = (event: PointerEvent) => {
  if (!isPanning.value) return;
  const element = event.currentTarget as HTMLElement;
  element.scrollLeft = scrollStartLeft - (event.clientX - pointerStartX);
  element.scrollTop = scrollStartTop - (event.clientY - pointerStartY);
};

const endPan = () => {
  isPanning.value = false;
};

onMounted(() => {
  void loadTree();
});
</script>

<style scoped lang="scss">
.organization-diagram {
  color: var(--color-text-body);
}

.compact-label {
  margin-bottom: 0.25rem;
  color: var(--color-text-heading);
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
}

.active-filter {
  display: inline-flex;
  min-height: 2.25rem;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-secondary);
  font-size: var(--font-size-b2);
}

.diagram-toolbar {
  gap: 0.75rem;
}

.diagram-toolbar-end {
  margin-left: auto;
}

.zoom-label {
  min-width: 3rem;
  color: var(--color-text-caption);
  font-size: var(--font-size-b2);
  text-align: center;
}

.diagram-viewport {
  min-height: 28rem;
  max-height: calc(100vh - 19rem);
  overflow: auto;
  padding: 2rem;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-container);
  background:
    radial-gradient(var(--color-grey-200) 0.75px, transparent 0.75px),
    var(--color-bg-surface);
  background-size: 18px 18px;
  cursor: grab;
  touch-action: none;

  &.is-panning {
    cursor: grabbing;
    user-select: none;
  }
}

.diagram-canvas {
  width: max-content;
  min-width: 100%;
  min-height: 100%;
}

.organization-tree {
  display: flex;
  justify-content: center;
  min-width: max-content;
  margin: 0;
  padding: 0;
}

.diagram-loading {
  display: flex;
  min-height: 20rem;
  align-items: flex-start;
  justify-content: center;
  gap: 1.5rem;
  padding: 3rem 1rem;
}

.diagram-skeleton-card {
  display: flex;
  width: 17rem;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-container);
  background: var(--color-bg-surface);
}

.skeleton-line {
  height: 0.75rem;
  border-radius: 0.25rem;
  background: var(--color-grey-100);
  animation: skeleton-pulse 1.2s ease-in-out infinite alternate;

  &.is-short {
    width: 55%;
  }
}

@keyframes skeleton-pulse {
  to {
    opacity: 0.45;
  }
}

@media (max-width: 768px) {
  .diagram-viewport {
    min-height: 22rem;
    max-height: calc(100vh - 16rem);
    padding: 1rem;
  }

  .diagram-toolbar-end {
    margin-left: 0;
  }
}
</style>
