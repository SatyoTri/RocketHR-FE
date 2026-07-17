import { reactive } from 'vue';

export interface ConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  type?: string;
}

interface ConfirmState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  type: string;
  resolvePromise: ((value: boolean) => void) | null;
}

const state = reactive<ConfirmState>({
  isOpen: false,
  title: '',
  message: '',
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  type: 'is-primary',
  resolvePromise: null,
});

export function useConfirmDialog() {
  const confirm = (options: ConfirmOptions): Promise<boolean> => {
    state.title = options.title || 'Confirm Action';
    state.message = options.message || 'Are you sure you want to proceed?';
    state.confirmText = options.confirmText || 'Confirm';
    state.cancelText = options.cancelText || 'Cancel';
    state.type = options.type || 'is-primary';
    state.isOpen = true;

    return new Promise((resolve) => {
      state.resolvePromise = resolve;
    });
  };

  const accept = () => {
    state.isOpen = false;
    if (state.resolvePromise) state.resolvePromise(true);
  };

  const cancel = () => {
    state.isOpen = false;
    if (state.resolvePromise) state.resolvePromise(false);
  };

  return { state, confirm, accept, cancel };
}
