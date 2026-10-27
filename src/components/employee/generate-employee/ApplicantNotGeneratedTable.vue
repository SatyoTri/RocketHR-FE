<template>
  <section>
    <BaseTable
      ref="tableRef"
      v-model:pagination="pagination"
      :columns="columns"
      :data="applicantData"
      :loading="loading"
      :selectable="false"
      @request="onRequest"
      @row-click="handleDetail"
    />
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { ApplicantNotGenerated } from './ApplicantNotGenerated';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useRouter } from 'vue-router';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  filterIds?: string;
}>();

const router = useRouter();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(true);

const pagination = ref<PaginationDto>({
  sortBy: 'createdDate',
  descending: true,
  page: 1,
  rowsPerPage: 10,
});

const applicantData = ref<PageDto<ApplicantNotGenerated>>({
  content: [],
  pageNumber: 0,
  pageSize: 10,
  totalElements: 0,
  totalPages: 0,
  last: true,
});

const columns: TableColumn<ApplicantNotGenerated>[] = [
  {
    key: 'applicantNo',
    label: 'Applicant No.',
    sortable: false,
    redirect: { routeName: 'applicant-detail', params: 'id' },
  },
  { key: 'fullName', label: 'Full Name', sortable: false },
];

const onRequest = async (tableProps: TableRequestDto) => {
  loading.value = true;

  const searchParams = new URLSearchParams();

  if (props.searchKeyword) {
    searchParams.append('search', props.searchKeyword);
  }

  if (props.filterIds) {
    searchParams.append('ids', props.filterIds);
  }

  const tablePropsRequest: TableRequestDto = {
    ...tableProps,
    params: searchParams,
  };

  try {
    const response = await paginationRequest<ApplicantNotGenerated>(
      '/api/hcadmin/irc-applicants',
      tablePropsRequest
    );

    applicantData.value = response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
  } finally {
    loading.value = false;
  }
};

const handleDetail = (row: ApplicantNotGenerated) => {
  router.push({
    name: 'applicant-detail',
    params: { id: row.id },
  });
};

const refreshTable = () => {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
};

defineExpose({ refreshTable });

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
