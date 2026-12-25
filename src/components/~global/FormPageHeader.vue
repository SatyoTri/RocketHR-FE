<template>
  <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-3">
      <BackButton v-if="showBack" />
      <h1 class="font-display text-xl font-bold tracking-tight text-brand-primary">
        {{ title }}
      </h1>
    </div>

    <div class="flex flex-wrap items-center gap-1.5">
      <slot name="actions">
        <Button
          v-if="showEdit && !isCreateMode"
          color="secondary"
          size="small"
          :permission="permissions?.edit"
          @click="$emit('toggle-edit')"
        >
          {{ isEditMode ? 'Cancel' : 'Edit' }}
        </Button>

        <Button
          v-if="showDelete && !isCreateMode"
          color="secondary"
          size="small"
          :permission="permissions?.delete"
          @click="$emit('delete', $event as never)"
        >
          Delete
        </Button>

        <Button
          v-if="showSave && isEditMode"
          color="secondary"
          size="small"
          type="submit"
          :form="formId"
          :loading="saving"
          :permission="isCreateMode ? permissions?.create : permissions?.edit"
        >
          {{ isCreateMode ? 'Create' : 'Save' }}
        </Button>

        <Button
          v-if="showClone && !isEditMode"
          color="secondary"
          size="small"
          :loading="saving"
          :permission="permissions?.clone"
          @click="$emit('clone')"
        >
          Clone
        </Button>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import BackButton from '@/components/~global/BackButton.vue';
import Button from '@/components/~global/Button.vue';

export interface FormPagePermissions {
  create?: string;
  edit?: string;
  delete?: string;
  clone?: string;
}

withDefaults(
  defineProps<{
    title: string;
    formId?: string;
    isCreateMode?: boolean;
    isEditMode?: boolean;
    saving?: boolean;
    showBack?: boolean;
    showEdit?: boolean;
    showDelete?: boolean;
    showSave?: boolean;
    showClone?: boolean;
    permissions?: FormPagePermissions;
  }>(),
  {
    formId: undefined,
    isCreateMode: false,
    isEditMode: false,
    saving: false,
    showBack: true,
    showEdit: true,
    showDelete: true,
    showSave: true,
    showClone: true,
    permissions: undefined,
  }
);

defineEmits<{
  (e: 'toggle-edit'): void;
  (e: 'delete', event: never): void;
  (e: 'clone'): void;
}>();
</script>
