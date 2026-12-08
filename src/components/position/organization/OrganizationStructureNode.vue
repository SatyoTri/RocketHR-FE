<template>
  <li
    class="organization-node"
    :class="{
      'is-dashed': node.isSolidLine === false,
      'is-neck': node.isNeck === true,
      'is-root': isRoot,
    }"
  >
    <article
      class="organization-node-card"
      :class="{ 'is-highlighted': highlighted }"
    >
      <div class="is-flex is-align-items-center is-justify-content-space-between">
        <span class="organization-code">
          {{ node.organizationCode || node.code || 'No code' }}
        </span>
        <span class="tag is-light organization-level">
          L{{ node.level ?? node.depth }}
        </span>
      </div>

      <p class="organization-name">{{ node.name }}</p>
      <div class="organization-node-meta">
        <span>Depth {{ node.depth }}</span>
        <span v-if="node.isNeck" class="tag is-warning is-light">Neck</span>
        <span
          v-if="node.isSolidLine === false"
          class="tag is-light"
          title="Dashed reporting line"
        >
          Dotted line
        </span>
      </div>

      <div class="organization-node-actions">
        <button
          v-if="node.children.length"
          type="button"
          class="button is-small is-white"
          :aria-label="expanded ? 'Collapse children' : 'Expand children'"
          :title="expanded ? 'Collapse children' : 'Expand children'"
          @click="$emit('toggle', node.id)"
        >
          <span class="icon is-small">
            <NavArrowUp v-if="expanded" />
            <NavArrowDown v-else />
          </span>
          <span>{{ node.children.length }}</span>
        </button>
        <button
          type="button"
          class="button is-small is-white"
          title="Focus this subtree"
          aria-label="Focus this subtree"
          @click="$emit('focus', node.id)"
        >
          <span class="icon is-small"><ZoomIn /></span>
        </button>
        <button
          type="button"
          class="button is-small is-white"
          title="Open organization details"
          aria-label="Open organization details"
          @click="$emit('detail', node.id)"
        >
          <span class="icon is-small"><EditPencil /></span>
        </button>
      </div>
    </article>

    <ul v-if="node.children.length && expanded" class="organization-children">
      <OrganizationStructureNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :expanded-ids="expandedIds"
        :search-term="searchTerm"
        @toggle="$emit('toggle', $event)"
        @focus="$emit('focus', $event)"
        @detail="$emit('detail', $event)"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { EditPencil, NavArrowDown, NavArrowUp, ZoomIn } from '@iconoir/vue';
import type { OrganizationTreeNode } from './organization';

defineOptions({ name: 'OrganizationStructureNode' });

const props = defineProps<{
  node: OrganizationTreeNode;
  expandedIds: Set<string>;
  searchTerm: string;
  isRoot?: boolean;
}>();

defineEmits<{
  toggle: [id: string];
  focus: [id: string];
  detail: [id: string];
}>();

const expanded = computed(() => props.expandedIds.has(props.node.id));
const highlighted = computed(() => {
  const keyword = props.searchTerm.trim().toLocaleLowerCase();
  if (!keyword) return false;
  return `${props.node.name} ${props.node.organizationCode ?? props.node.code ?? ''}`
    .toLocaleLowerCase()
    .includes(keyword);
});
</script>

<style scoped lang="scss">
.organization-node {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  list-style: none;
  padding: 1.5rem 0.75rem 0;
  text-align: left;

  &.is-root {
    padding-top: 0;

    &::before,
    &::after {
      display: none;
    }
  }

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    width: 50%;
    height: 1.5rem;
    border-top: 1px solid var(--color-border-strong);
  }

  &::before {
    right: 50%;
  }

  &::after {
    left: 50%;
    border-left: 1px solid var(--color-border-strong);
  }

  &:first-child::before {
    border-top: 0;
  }

  &:last-child::after {
    border-top: 0;
  }

  &:only-child::before {
    display: none;
  }

  &.is-dashed::before,
  &.is-dashed::after {
    border-top-style: dashed;
  }

  &.is-dashed::after {
    border-left-style: dashed;
  }
}

.organization-node-card {
  width: 17rem;
  max-width: 17rem;
  padding: 0.875rem;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-container);
  background: var(--color-bg-surface);
  box-shadow: 0 2px 8px rgb(26 26 26 / 6%);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &.is-highlighted {
    border-color: var(--color-blue-500);
    box-shadow: 0 0 0 2px var(--color-blue-100);
  }

  .is-neck & {
    border-left: 3px solid var(--color-yellow-500);
  }
}

.organization-code {
  overflow: hidden;
  color: var(--color-text-secondary);
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.organization-level {
  flex: 0 0 auto;
  margin-left: 0.5rem;
  font-size: var(--font-size-c1);
}

.organization-name {
  margin: 0.625rem 0;
  color: var(--color-text-heading);
  font-size: var(--font-size-b2);
  font-weight: var(--font-weight-semibold);
  overflow-wrap: anywhere;
}

.organization-node-meta,
.organization-node-actions {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.organization-node-meta {
  min-height: 1.5rem;
  color: var(--color-text-caption);
  font-size: var(--font-size-c1);
}

.organization-node-actions {
  justify-content: flex-end;
  margin-top: 0.5rem;

  .button {
    border-color: var(--color-border-subtle);
    color: var(--color-text-secondary);
  }
}

.organization-children {
  position: relative;
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 0;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    height: 1.5rem;
    border-left: 1px solid var(--color-border-strong);
  }
}
</style>
