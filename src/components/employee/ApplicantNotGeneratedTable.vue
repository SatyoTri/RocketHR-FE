<template>
  <section>
    <div
      v-if="errorMessage"
      class="notification is-danger is-light"
      role="alert"
    >
      <p>{{ errorMessage }}</p>
      <Button class="mt-3" color="danger" size="small" @click="refreshTable">
        Retry
      </Button>
    </div>

    <BaseTable
      ref="tableRef"
      v-show="!errorMessage && (loading || applicantData.content.length > 0)"
      v-model:pagination="pagination"
      :columns="columns"
      :data="applicantData"
      :loading="loading"
      :selectable="false"
      @request="onRequest"
    />

    <div
      v-if="
        !errorMessage &&
        !loading &&
        hasLoaded &&
        applicantData.content.length === 0
      "
      class="notification is-light has-text-centered"
      role="status"
    >
      No applicants are awaiting generation.
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
  TableRequestDto,
} from '@/types/pagination/pagination';
import type { ApplicantNotGenerated } from './ApplicantNotGenerated';
import { paginationRequest } from '@/types/pagination/apiHelper';

type BaseTableExpose = {
  requestServerInteraction(): void;
};

const props = defineProps<{
  searchKeyword?: string;
  filterIds?: string;
}>();

const tableRef = ref<BaseTableExpose | null>(null);
const loading = ref(true);
const hasLoaded = ref(false);
const errorMessage = ref('');

const pagination = ref<PaginationDto>({
  sortBy: 'id',
  descending: false,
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
  { key: 'applicantNo', label: 'Applicant No.', sortable: false },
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
      '/api/hcadmin/irc-applicants/not-generated',
      tablePropsRequest
    );

    applicantData.value = response.data;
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

defineExpose({ refreshTable });

onMounted(() => {
  tableRef.value?.requestServerInteraction();
});
</script>
