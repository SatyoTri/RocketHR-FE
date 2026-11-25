<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">Interface</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item mr-3" style="width: 220px"></div>

        <div class="level-item mr-3">
          <SearchInput
            v-model="searchKeyword"
            @search="triggerTableSearch"
            placeholder="Search Interface..."
          />
        </div>

        <div class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-plus"
            @click="goCreate"
            permission="employment.interface.create"
          >
            Add Attendance Result
          </Button>
        </div>
        <Button
          color="secondary"
          size="small"
          @click="handleBulkDelete"
          permission="employment.interface.delete"
        >
          Delete
        </Button>
      </div>
    </div>

    <InterfaceTable
      ref="tableComponentRef"
      v-model:selected="selectedRows"
      :search-keyword="searchKeyword"
      :employment-id="employmentId"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';

import InterfaceTable from '@/components/employment/interface/InterfaceTable.vue';
import { api } from '@/boot/axios';
import { useNotify } from '@/composables/notify';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import type { InterfaceDTO } from '@/components/employment/interface/interface';

const router = useRouter();
const route = useRoute();
const searchKeyword = ref('');
const employmentId = computed(() => route.params.id as string | undefined);
const isEmploymentDetail = computed(() => route.name === 'employment-interface');

const { notify } = useNotify();
const { confirm } = useConfirmDialog();
const loading = ref(false);
const selectedRows = ref<InterfaceDTO[]>([]);

const goCreate = () =>
  router.push({
    name: isEmploymentDetail.value
      ? 'employment-interface-create'
      : 'interface-create',
    ...(isEmploymentDetail.value ? { params: { id: employmentId.value } } : {}),
  });

const tableComponentRef = ref<InstanceType<typeof InterfaceTable> | null>(null);

const triggerTableSearch = () => {
  tableComponentRef.value?.refreshTable();
};

const handleBulkDelete = async () => {
  if (selectedRows.value.length === 0) {
    notify({
      type: 'warning',
      message: 'Please select at least one interface record to delete.',
    });
    return;
  }

  const isConfirmed = await confirm({
    title: 'Bulk Delete Interface Records',
    message: `Are you sure you want to delete ${selectedRows.value.length} selected interface records?`,
    confirmText: 'Yes, Delete All',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) return;

  try {
    loading.value = true;
    const idsToDelete = selectedRows.value.map((row) => row.id);

    await api.delete('/api/hcadmin/interfaces/bulk-deletes', {
      data: { ids: idsToDelete },
    });

    notify({
      type: 'success',
      message: `${selectedRows.value.length} interface records deleted successfully.`,
    });

    selectedRows.value = [];
    tableComponentRef.value?.refreshTable();
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to delete interface records';
    notify({
      type: 'error',
      message,
    });
  } finally {
    loading.value = false;
  }
};
</script>
