<template>
  <section>
    <div class="is-max-widescreen">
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
        <template #cell-selection="{ row }">
          <label class="radio">
            <input
              type="radio"
              name="selectedLetter"
              :checked="selectedRow?.id === row.id"
              @change="handleSelect(row)"
            />
          </label>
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

interface LetterSearchParams {
  type: string;
  subType: string;
  filterBy: string;
  employeeId?: string;
  startDate?: string;
  endDate?: string;
  showOnAddress?: boolean;
}

/**
 * DTO hasil normalisasi dari backend.
 *
 * Backend perlu mengembalikan struktur yang sama untuk
 * hasil HREMPDISCIPLINE, TMTRANREQUEST, dan HREMPASSIGNMENT.
 */
export interface LetterResultDTO {
  id: string;
  employeeNo: string;
  employeeName: string;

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
  apiEndpoint: string;
}>();

const emit = defineEmits<{
  (e: 'select', row: LetterResultDTO): void;
}>();

interface BaseTableExpose {
  requestServerInteraction(): void;
}

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(false);

const selectedRow = ref<LetterResultDTO | null>(null);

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

/**
 * Menentukan jenis struktur tabel berdasarkan
 * Type dan Sub Type dari filter Salesforce.
 */
const resultType = computed<ResultType>(() => {
  const { type, subType } = props.searchParams ?? {
    type: '',
    subType: '',
  };

  if (type === 'Surat Peringatan') {
    return 'DISCIPLINE';
  }

  if (type === 'Surat Keputusan') {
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
 * Kolom tabel mengikuti struktur Visualforce Salesforce.
 */
const columns = computed<TableColumn<LetterResultDTO>[]>(() => {
  const selectionColumn: TableColumn<LetterResultDTO> = {
    key: 'selection',
    label: '',
    sortable: false,
    width: '55px',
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
        selectionColumn,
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
          width: '500px',
        },
        dateColumn,
      ];

    case 'TRANSACTION':
      return [
        selectionColumn,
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
      ];

    case 'ASSIGNMENT_WITH_END_DATE':
      return [
        selectionColumn,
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
      ];

    case 'ASSIGNMENT':
    default:
      return [
        selectionColumn,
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
      ];
  }
});

const handleSelect = (row: LetterResultDTO) => {
  selectedRow.value = row;
  emit('select', row);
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

const onRequest = async (tableProps: TableRequestDto) => {
  if (!props.searchParams) return;

  loading.value = true;

  const searchParams = new URLSearchParams();

  Object.entries(props.searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<LetterResultDTO>(
      props.apiEndpoint,
      tablePropsRequest
    );

    letterData.value = response.data;

    // Reset pilihan ketika hasil pencarian berubah.
    selectedRow.value = null;
  } catch (error) {
    console.error('Failed to fetch letter data', error);
  } finally {
    loading.value = false;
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

    refreshTable();
  },
  { deep: true }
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
