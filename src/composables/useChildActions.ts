import { ref, watch, type Ref } from 'vue';

export interface PageAction {
  visible: boolean;
  permission?: string;
  execute: () => void | Promise<void>;
}

export interface ChildActions {
  edit?: PageAction;
  save?: PageAction;
  clone?: PageAction;
  delete?: PageAction;
  create?: PageAction;
}

export function useChildActions(childRef: Ref<any>) {
  const actions = ref<ChildActions>({});

  watch(
    childRef,
    (newRef) => {
      actions.value = newRef?.actions ?? {};
    },
    {
      immediate: true,
      flush: 'post',
    }
  );

  return { actions };
}
