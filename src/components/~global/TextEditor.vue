<template>
  <div class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">
        {{ label }}
        <span v-if="isRequiredIndicator" class="has-text-danger">*</span>
      </label>

      <div class="control">
        <div class="ckeditor-wrapper" :class="{ 'is-danger': errorMessage }">
          <Ckeditor
            :editor="editor"
            v-model="internalValue"
            :config="editorConfig"
            :disabled="disabled"
            @blur="validate"
          />
        </div>

        <p v-if="errorMessage" class="help is-danger">
          {{ errorMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject, onMounted, onUnmounted } from 'vue';
import { Ckeditor } from '@ckeditor/ckeditor5-vue';
import {
  ClassicEditor,
  FileRepository,
  Paragraph,
  Essentials,
  Undo,
  Heading,
  Font,
  Bold,
  Italic,
  Strikethrough,
  Subscript,
  Superscript,
  Code,
  Table,
  TableToolbar,
  Link,
  Image,
  ImageToolbar,
  ImageUpload,
  BlockQuote,
  CodeBlock,
  Alignment,
  List,
  TodoList,
  Indent,
} from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';

const props = defineProps<{
  label: string;
  modelValue?: string | null;
  disabled?: boolean;
  rows?: number;
  columnClass?: string;
  rules?: Array<(val: any) => boolean | string>;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const editor = ClassicEditor as any;

function Base64UploadAdapterPlugin(editor: any) {
  editor.plugins.get('FileRepository').createUploadAdapter = (loader: any) => {
    return {
      upload: () => {
        return new Promise((resolve, reject) => {
          loader.file.then((file: File) => {
            const reader = new FileReader();
            reader.onload = () => resolve({ default: reader.result });
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
          });
        });
      },
      abort: () => {},
    };
  };
}

const editorConfig = ref({
  licenseKey: 'GPL',
  plugins: [
    Essentials,
    Undo,
    Heading,
    Font,
    Bold,
    Italic,
    Strikethrough,
    Subscript,
    Superscript,
    Code,
    Table,
    TableToolbar,
    Link,
    Image,
    ImageToolbar,
    ImageUpload,
    FileRepository,
    BlockQuote,
    CodeBlock,
    Alignment,
    List,
    TodoList,
    Indent,
    Paragraph,
  ],
  extraPlugins: [Base64UploadAdapterPlugin],
  toolbar: [
    'undo',
    'redo',
    '|',
    'heading',
    'paragraph',
    '|',
    'fontfamily',
    'fontsize',
    'fontColor',
    'fontBackgroundColor',
    '|',
    'bold',
    'italic',
    'strikethrough',
    'subscript',
    'superscript',
    'code',
    '|',
    'insertTable',
    '|',
    'link',
    'uploadImage',
    'blockQuote',
    'codeBlock',
    '|',
    'alignment',
    '|',
    'bulletedList',
    'numberedList',
    'todoList',
    'outdent',
    'indent',
  ],
  placeholder: 'Ketik di sini...',
});

const internalValue = computed({
  get: () => props.modelValue ?? '',
  set: (val: string) => {
    emit('update:modelValue', val);

    if (errorMessage.value) {
      errorMessage.value = '';
    }
  },
});

const errorMessage = ref<string>('');

const isRequiredIndicator = computed(() => {
  if (!props.rules || props.rules.length === 0) return false;

  for (const rule of props.rules) {
    const testResult = rule(null);

    if (typeof testResult === 'string') {
      return true;
    }
  }

  return false;
});

const validate = (): boolean => {
  if (props.disabled) return true;

  if (props.rules && props.rules.length > 0) {
    for (const rule of props.rules) {
      let currentValue = internalValue.value;

      if (currentValue === '<p>&nbsp;</p>' || currentValue === '<p></p>') {
        currentValue = '';
      }

      const result = rule(currentValue);

      if (typeof result === 'string') {
        errorMessage.value = result;
        return false;
      }
    }
  }

  errorMessage.value = '';
  return true;
};

const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

onMounted(() => {
  if (formContext) {
    formContext.registerField(validate);
  }
});

onUnmounted(() => {
  if (formContext) {
    formContext.unregisterField(validate);
  }
});

defineExpose({ validate });
</script>

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-900);
  margin-bottom: 0.25rem;
}

.ckeditor-wrapper :deep(.ck-editor__editable) {
  min-height: 120px;
  font-size: var(--font-size-b3); /* Font size compact */
  border-bottom-left-radius: 4px !important;
  border-bottom-right-radius: 4px !important;
}

.ckeditor-wrapper :deep(.ck-toolbar) {
  border-top-left-radius: 4px !important;
  border-top-right-radius: 4px !important;
}

.ckeditor-wrapper.is-danger :deep(.ck-toolbar),
.ckeditor-wrapper.is-danger :deep(.ck-editor__editable) {
  border-color: var(--color-red-500) !important;
}

.ckeditor-wrapper :deep(.ck-editor__editable.ck-focused) {
  border-color: var(--color-blue-600) !important;
  box-shadow: 0 0 0 1px var(--color-blue-600) !important;
}
.ckeditor-wrapper.is-danger :deep(.ck-editor__editable.ck-focused) {
  border-color: var(--color-red-500) !important;
  box-shadow: 0 0 0 1px var(--color-red-500) !important;
}
</style>
