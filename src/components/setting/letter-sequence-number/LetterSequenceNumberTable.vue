<template>
  <section>
    <div class="is-max-widescreen">
      <BaseTable
        ref="tableRef"
        v-model:pagination="pagination"
        :columns="columns"
        :data="letterSequenceNumberData"
        :loading="loading"
        :has-actions="true"
        @request="onRequest"
        @row-click="handleDetail"
      >
        <template #actions="{ row }">
          <div class="buttons are-small">
            <Button
              color="info"
              light
              size="small"
              icon-left="fas fa-pen"
              data-testid="btn-edit"
              permission="settings.letter-sequence-number.edit"
              @click.stop="handleEdit(row)"
            >
              Edit
            </Button>

            <Button
              color="danger"
              light
              size="small"
              icon-left="fas fa-trash"
              data-testid="btn-delete"
              permission="settings.letter-sequence-number.delete"
              @click.stop="handleDelete(row)"
            >
              Delete
            </Button>
          </div>
        </template>
      </BaseTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { LetterSequenceNumber } from './letter-sequence-number';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useNotify } from '@/composables/notify';
import { api } from '@/boot/axios';
import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword: string;
}>();

const router = useRouter();
const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const letterSequenceNumberData = ref<PageDto<LetterSequenceNumber>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const columns: TableColumn<LetterSequenceNumber>[] = [
  {
    key: 'name',
    label: 'Sequence Number',
    sortable: true,
  },
  {
    key: 'letterType',
    label: 'Letter Type',
    sortable: true,
  },
];

const handleEdit = (row: LetterSequenceNumber) => {
  router.push({
    name: 'letter-sequence-number-edit',
    params: {
      id: row.id,
    },
  });
};

const handleDetail = (row: LetterSequenceNumber) => {
  router.push({
    name: 'letter-sequence-number-detail',
    params: {
      id: row.id,
    },
  });
};

const handleDelete = async (row: LetterSequenceNumber) => {
  const isConfirmed = await confirm({
    title: 'Delete Letter Number Sequence ',
    message: `Are you sure you want to delete Letter Number Sequence  "${row.name}"?`,
    confirmText: 'Yes, Delete',
    cancelText: 'Cancel',
    type: 'is-danger',
  });

  if (!isConfirmed) {
    return;
  }

  try {
    await api.delete(`/api/hcadmin/letter-number-sequences/${row.id}`);

    notify({
      type: 'success',
      message: 'Letter Number Sequence  deleted successfully.',
    });

    refreshTable();
  } catch (error: any) {
    notify({
      type: 'error',
      message: error.message || 'Failed to delete Letter Number Sequence ',
    });

    console.error(error);
  }
};

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<LetterSequenceNumber>(
      '/api/hcadmin/letter-number-sequences',
      tablePropsRequest
    );

    letterSequenceNumberData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

defineExpose({
  refreshTable,
});

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
