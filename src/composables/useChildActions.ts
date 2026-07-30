import { ref, watch, type Ref } from 'vue';

/**
 * Standard action interface that child tab components can expose.
 *
 * Each child component exposes the actions it supports via `defineExpose({ actions: { ... } })`.
 * The parent layout picks them up automatically and renders the appropriate buttons.
 */
export interface ChildActions {
  edit?: () => void | Promise<void>;
  save?: () => void | Promise<void>;
  clone?: () => void | Promise<void>;
  delete?: () => void | Promise<void>;
  create?: () => void | Promise<void>;
}

/**
 * Composable that watches a child component ref and extracts its exposed actions.
 *
 * Usage in the layout:
 * ```ts
 * const childRef = ref<any>(null);
 * const { actions } = useChildActions(childRef);
 * ```
 *
 * Usage in the child:
 * ```ts
 * defineExpose({
 *   actions: {
 *     edit: toggleEditMode,
 *     save: handleSave,
 *   },
 * });
 * ```
 */
export function useChildActions(childRef: Ref<any>) {
  const actions = ref<ChildActions>({});

  watch(
    childRef,
    (newRef) => {
      if (newRef?.actions) {
        actions.value = newRef.actions;
      } else {
        actions.value = {};
      }
    },
    {
      immediate: true,
      flush: 'post',
    }
  );

  return { actions };
}
