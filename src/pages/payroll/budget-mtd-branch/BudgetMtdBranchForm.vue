<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton />
        <div>
          <h1 class="title is-4 mb-1">{{ pageTitle }}</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            v-if="!isCreateMode"
            color="secondary"
            size="small"
            icon-left="fas fa-edit"
            @click="toggleEditMode"
            permission="payroll.budget-mtd-branch.edit"
          >
            {{ isEditMode ? 'Cancel' : 'Edit' }}
          </Button>

          <Button
            v-if="isEditMode"
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            type="submit"
            form="budget-mtd-branch-form"
            :permission="
              isCreateMode
                ? 'payroll.budget-mtd-branch.create'
                : 'payroll.budget-mtd-branch.edit'
            "
          >
            {{ isCreateMode ? 'Create' : 'Save' }}
          </Button>

          <Button
            v-if="!isEditMode"
            color="success"
            size="small"
            icon-left="fas fa-copy"
            @click="handleClone"
            permission="payroll.budget-mtd-branch.clone"
          >
            Clone
          </Button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">
        Loading data...
      </button>
    </div>

    <div v-else>
      <BudgetMtdBranchForm
        :form="form"
        :is-edit-mode="isEditMode"
        :is-create-mode="isCreateMode"
        @submit="handleSave"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';

import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';

import type { DefaultResponse } from '@/types/response';

import type { BudgetMtdBranch } from '@/components/payroll/budget-mtd-branch/budget-mtd-branch';
import BudgetMtdBranchForm from '@/components/payroll/budget-mtd-branch/BudgetMtdBranchForm.vue';

const route = useRoute();
const router = useRouter();

const { notify } = useNotify();
const { confirm } = useConfirmDialog();

const loading = ref(false);
const saving = ref(false);

const isCreateMode = computed(() => route.name === 'budget-mtd-branch-create');

const isEditMode = computed(
  () => isCreateMode.value || route.name === 'budget-mtd-branch-edit'
);

const pageTitle = computed(() => {
  if (isCreateMode.value) return 'Create Budget MTD Branch';
  return isEditMode.value
    ? 'Edit Budget MTD Branch'
    : 'Budget MTD Branch Detail';
});

const createEmptyForm = (): BudgetMtdBranch => ({
  id: '',
  name: '',
  budgetYear: '',
  costCenterDept: '',
  costCenterLoc: '',
  hoRegional: '',
  regional: '',
  organizationGroup: '',
  keterangan: '',
});

const form = reactive<BudgetMtdBranch>(createEmptyForm());

const fetchDetail = async (id: string) => {
  loading.value = true;

  try {
    const response = await api.get<DefaultResponse<BudgetMtdBranch>>(
      `/api/hcadmin/budget-mtd-branch/${id}`
    );

    Object.assign(form, response.data);
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to load data Budget MTD Branch.',
    });
  } finally {
    loading.value = false;
  }
};

const toggleEditMode = async () => {
  const id = route.params.id as string;

  if (isEditMode.value) {
    const ok = await confirm({
      title: 'Discard Changes?',
      message:
        'Are you sure you want to cancel? Any unsaved changes will be lost.',
      confirmText: 'Yes, Discard',
      cancelText: 'No',
      type: 'is-danger',
    });

    if (!ok) return;

    fetchDetail(id);
    router.back();
  } else {
    router.push({
      name: 'budget-mtd-branch-edit',
      params: { id },
    });
  }
};

const handleSave = async () => {
  const ok = await confirm({
    title: isCreateMode.value ? 'Create Budget MTD Branch' : 'Save Changes',
    message: isCreateMode.value
      ? 'Create this Budget MTD Branch?'
      : 'Save changes?',
    confirmText: isCreateMode.value ? 'Create' : 'Save',
    type: 'is-success',
  });

  if (!ok) return;

  saving.value = true;

  try {
    const { id, createdDate, createdBy, modifiedDate, modifiedBy, ...payload } =
      form as Record<string, any>;

    if (isCreateMode.value) {
      await api.post('/api/hcadmin/budget-mtd-branch', payload);

      notify({
        type: 'success',
        message: 'Budget MTD Branch created successfully.',
      });

      router.push({
        name: 'budget-mtd-branch',
      });
    } else {
      const idParam = route.params.id as string;

      await api.put(`/api/hcadmin/budget-mtd-branch/${idParam}`, payload);

      notify({
        type: 'success',
        message: 'Changes saved successfully.',
      });

      router.back();
    }
  } catch (e) {
    notify({
      type: 'error',
      message: 'Failed to save data.',
    });

    console.error(e);
  } finally {
    saving.value = false;
  }
};

const handleClone = () => {
  const clonedData = {
    ...form,
    id: null,
  };

  notify({
    type: 'info',
    message: 'Opening form clone...',
  });

  router.push({
    name: 'budget-mtd-branch-create',
    state: {
      clonedData: JSON.stringify(clonedData),
    },
  });
};

onMounted(() => {
  if (isCreateMode.value) {
    Object.assign(form, createEmptyForm());

    const cloned = history.state?.clonedData;

    if (cloned) {
      Object.assign(form, JSON.parse(cloned));
      form.id = '';
    }

    return;
  }

  const id = route.params.id as string;

  if (id) {
    fetchDetail(id);
  }
});
</script>
