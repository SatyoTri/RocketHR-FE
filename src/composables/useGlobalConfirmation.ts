import { reactive } from 'vue';

export interface ConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  type?: string; // Menyimpan kelas seperti 'is-danger', 'is-warning', dll.
  showInput?: boolean;
  inputValue?: string;
  inputPlaceholder?: string;
  inputHint?: string;
  verticalButtons?: boolean;
}

export interface ConfirmState extends ConfirmOptions {
  isOpen: boolean;
  resolve?: (value: any) => void;
  reject?: (reason?: any) => void;
}

const state = reactive<ConfirmState>({
  isOpen: false,
  title: '',
  message: '',
  confirmText: 'Ok',
  cancelText: 'Cancel',
  type: '',
  showInput: false,
  inputValue: '',
  inputPlaceholder: '',
  inputHint: '',
  verticalButtons: false,
});

export function useConfirmDialog() {
  const confirm = (options: ConfirmOptions): Promise<any> => {
    return new Promise((resolve, reject) => {
      state.title = options.title || '';
      state.message = options.message || '';
      state.confirmText = options.confirmText ?? 'Simpan';
      state.cancelText = options.cancelText ?? 'Cancel';
      state.type = options.type || '';
      state.showInput = options.showInput || false;
      state.inputValue = options.inputValue || '';
      state.inputPlaceholder = options.inputPlaceholder || 'Tulis disini...';
      state.inputHint = options.inputHint || '';
      state.verticalButtons = options.verticalButtons || false;
      state.resolve = resolve;
      state.reject = reject;
      state.isOpen = true;
    });
  };

  const accept = (data?: any) => {
    state.isOpen = false;
    // Mengembalikan nilai input jika showInput aktif, atau boolean true jika konfirmasi biasa
    state.resolve?.(state.showInput ? data ?? state.inputValue : true);
  };

  const cancel = () => {
    state.isOpen = false;
    state.resolve?.(false);
  };

  return { state, confirm, accept, cancel };
}
