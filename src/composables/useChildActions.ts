import { ref, watch, type Ref } from 'vue';

export interface PageAction {
  visible: boolean;
  permission?: string;
  loading?: boolean;
  execute: () => void | Promise<void>;
}

export interface CustomPageAction extends PageAction {
  id: string;
  label: string;
  color?:
    | 'primary'
    | 'secondary'
    | 'link'
    | 'info'
    | 'success'
    | 'warning'
    | 'danger';
  iconLeft?: string;
  detailOnly?: boolean;
}

export interface ChildActions {
  edit?: PageAction;
  save?: PageAction;
  clone?: PageAction;
  delete?: PageAction;
  create?: PageAction;
  customActions?: CustomPageAction[];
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
