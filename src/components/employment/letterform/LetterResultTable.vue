<template>
  <section>
    <div class="is-max-widescreen">
      <div class="table-scroll-container">
        <BaseTable
          ref="tableRef"
          v-model:pagination="pagination"
          :columns="columns"
          :data="letterData"
          :loading="loading"
          :has-actions="false"
          :selectable="false"
          @request="onRequest"
        >
          <template #cell-action="{ row }">
            <Button
              color="primary"
              class="is-small"
              @click="openCreateModal(row)"
            >
              Create
            </Button>
          </template>
          <!-- Format tanggal -->
          <template #cell-startDate="{ value }">
            {{ formatDate(value) }}
          </template>

          <template #cell-endDate="{ value }">
            {{ formatDate(value) }}
          </template>
        </BaseTable>
      </div>
    </div>

    <!-- Modal Pop-Up Other Information -->
    <LetterOtherInfoModal
      v-model="isModalOpen"
      :row="selectedRow"
      :show-surat-kuasa="isSuratKuasaRequired"
      :show-payroll="isPayrollRequired"
      :show-payroll-detail="isPayrollDetailRequired"
      :show-bantuan-penugasan="isBantuanPenugasanRequired"
      @preview="handlePreviewSubmit"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import type {
  TableColumn,
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { paginationRequest } from '@/types/pagination/apiHelper';
import BaseTable from '@/components/~global/BaseTable.vue';
import { useNotify } from '@/composables/notify';
import LetterOtherInfoModal, {
  type LetterOtherInfoPayload,
} from './LetterOtherInfoModal.vue';
import Button from '@/components/~global/Button.vue';

interface LetterSearchParams {
  type: string;
  subType: string;
  filterBy: string;
  employeeId?: string;
  startDate?: string | number | null;
  endDate?: string | number | null;
  showOnAddress?: boolean;
}

export interface LetterResultDTO {
  id: string;
  employeeNo?: string | null;
  employeeName?: string | null;

  warningLevel?: string;
  description?: string;

  position?: string;
  divisionRegion?: string;

  workLocation?: string;
  employeeStatus?: string;

  startDate?: string | null;
  endDate?: string | null;
}

type ResultType =
  | 'DISCIPLINE'
  | 'TRANSACTION'
  | 'ASSIGNMENT'
  | 'ASSIGNMENT_WITH_END_DATE';

const props = defineProps<{
  searchParams: LetterSearchParams | null;
  searchKeyword?: string;
  apiEndpoint: string;
}>();

const emit = defineEmits<{
  (e: 'preview', payload: LetterOtherInfoPayload): void;
  (e: 'loading-change', value: boolean): void;
  (e: 'refreshed', timestamp: number): void;
}>();

interface BaseTableExpose {
  requestServerInteraction(): void;
}

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);
const { notify } = useNotify();

const selectedRow = ref<LetterResultDTO | null>(null);
const isModalOpen = ref(false);

const pagination = ref<PaginationDto>({
  sortBy: 'employeeNo',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const letterData = ref<PageDto<LetterResultDTO>>({
  content: [],
  pageNumber: 1,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: false,
});

const resultType = computed<ResultType>(() => {
  const { type, subType } = props.searchParams ?? {
    type: '',
    subType: '',
  };

  if (type === 'Surat Peringatan') {
    return 'DISCIPLINE';
  }

  if (
    type === 'Surat Keputusan' ||
    type === 'Surat Addendum' ||
    (type === 'Surat Keterangan' && subType === 'Reference Letter')
  ) {
    return 'TRANSACTION';
  }

  if (
    type === 'Surat Keterangan' &&
    (subType === 'Surat Resign PHK' || subType === 'Surat Resign Normal')
  ) {
    return 'ASSIGNMENT_WITH_END_DATE';
  }

  return 'ASSIGNMENT';
});

/**
 * Sesuaikan kondisi boolean berikut dengan logika Apex FormSuratController Anda
 * (displayComp, displayPayroll, displayPayroll2, displayPayroll3)
 */
const isSuratKuasaRequired = computed(() => {
  const { type } = props.searchParams ?? { type: '' };
  return type === 'Surat Perjanjian Kerja' || type === 'Surat Addendum';
});

const isPayrollRequired = computed(() => {
  const { type } = props.searchParams ?? { type: '' };
  return type === 'Surat Keputusan' || type === 'Surat Addendum';
});

const isPayrollDetailRequired = computed(() => {
  const { type } = props.searchParams ?? { type: '' };
  return type === 'Surat Keputusan';
});

const isBantuanPenugasanRequired = computed(() => {
  const { subType } = props.searchParams ?? { subType: '' };
  return subType === 'Mutasi' || subType === 'Penugasan';
});

const columns = computed<TableColumn<LetterResultDTO>[]>(() => {
  const actionColumn: TableColumn<LetterResultDTO> = {
    key: 'action',
    label: 'Action',
    sortable: false,
    width: '95px',
    field: () => '',
  };

  const employeeColumns: TableColumn<LetterResultDTO>[] = [
    {
      key: 'employeeNo',
      label: 'Employee No',
      sortable: true,
    },
    {
      key: 'employeeName',
      label: 'Employee Name',
      sortable: true,
    },
  ];

  const dateColumn: TableColumn<LetterResultDTO> = {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
  };

  switch (resultType.value) {
    case 'DISCIPLINE':
      return [
        ...employeeColumns,
        {
          key: 'warningLevel',
          label: 'Warning Level',
          sortable: true,
        },
        {
          key: 'description',
          label: 'Description',
          sortable: false,
          truncate: true,
          maxLines: 2,
          showTooltip: true,
        },
        dateColumn,
        actionColumn,
      ];

    case 'TRANSACTION':
      return [
        ...employeeColumns,
        {
          key: 'position',
          label: 'Position',
          sortable: true,
        },
        {
          key: 'divisionRegion',
          label: 'Division/Region',
          sortable: true,
        },
        {
          key: 'employeeStatus',
          label: 'Employee Status',
          sortable: true,
        },
        dateColumn,
        actionColumn,
      ];

    case 'ASSIGNMENT_WITH_END_DATE':
      return [
        ...employeeColumns,
        {
          key: 'position',
          label: 'Position',
          sortable: true,
        },
        {
          key: 'workLocation',
          label: 'Work Location',
          sortable: true,
        },
        {
          key: 'employeeStatus',
          label: 'Employee Status',
          sortable: true,
        },
        dateColumn,
        {
          key: 'endDate',
          label: 'End Date',
          sortable: true,
        },
        actionColumn,
      ];

    case 'ASSIGNMENT':
    default:
      return [
        ...employeeColumns,
        {
          key: 'position',
          label: 'Position',
          sortable: true,
        },
        {
          key: 'workLocation',
          label: 'Work Location',
          sortable: true,
        },
        {
          key: 'employeeStatus',
          label: 'New Employee Status',
          sortable: true,
        },
        dateColumn,
        actionColumn,
      ];
  }
});

const openCreateModal = (row: LetterResultDTO) => {
  selectedRow.value = row;
  isModalOpen.value = true;
};

const handlePreviewSubmit = (payload: LetterOtherInfoPayload) => {
  isModalOpen.value = false;
  emit('preview', payload);
};

const formatDate = (value?: string | null) => {
  if (!value) return '-';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

const toIsoDate = (value: string | number) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid date filter.');
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const onRequest = async (tableProps: TableRequestDto) => {
  if (!props.searchParams) return;

  loading.value = true;
  emit('loading-change', true);

  try {
    const searchParams = new URLSearchParams();

    Object.entries(props.searchParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        const paramValue =
          (key === 'startDate' || key === 'endDate') &&
          (typeof value === 'string' || typeof value === 'number')
            ? toIsoDate(value)
            : String(value);
        searchParams.append(key, paramValue);
      }
    });

    const trimmedKeyword = props.searchKeyword?.trim();
    if (trimmedKeyword) {
      searchParams.append('search', trimmedKeyword);
    }

    const tablePropsRequest: TableRequestDto = {
      ...tableProps,
      params: searchParams,
    };

    const response = await paginationRequest<LetterResultDTO>(
      props.apiEndpoint,
      tablePropsRequest
    );

    letterData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch letter data', error);
    letterData.value = {
      content: [],
      pageNumber: pagination.value.page - 1,
      pageSize: pagination.value.rowsPerPage,
      totalElements: 0,
      totalPages: 0,
      last: true,
    };
    notify({
      type: 'error',
      message:
        error instanceof Error ? error.message : 'Failed to fetch letter data.',
    });
  } finally {
    loading.value = false;
    emit('loading-change', false);
    emit('refreshed', Date.now());
  }
};

const refreshTable = () => {
  pagination.value.page = 1;
  selectedRow.value = null;
  tableRef.value?.requestServerInteraction();
};

watch(
  () => props.searchParams,
  () => {
    if (!props.searchParams) return;

    selectedRow.value = null;
    refreshTable();
  },
  { deep: true }
);

watch(
  () => props.searchKeyword,
  () => {
    if (!props.searchParams) return;

    selectedRow.value = null;
    refreshTable();
  }
);

defineExpose({
  refreshTable,
  selectedRow,
});

onMounted(() => {
  if (props.searchParams) {
    tableRef.value?.requestServerInteraction();
  }
});
</script>
