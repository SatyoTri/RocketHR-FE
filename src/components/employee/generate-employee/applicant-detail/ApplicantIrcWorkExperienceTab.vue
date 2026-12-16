<template>
  <section>
    <div class="level mb-4">
      <div class="level-left">
        <div class="level-item">
          <span class="is-size-7 has-text-grey">
            {{ summaryText }}
          </span>
        </div>
      </div>

      <div class="level-right">
        <div class="level-item">
          <SearchInput v-model="searchKeyword" @search="applySearch" />
        </div>

        <div class="level-item">
          <Button
            size="small"
            :icon-left-component="Refresh"
            :loading="loading"
            @click="$emit('refresh')"
          />
        </div>
      </div>
    </div>

    <div class="is-max-widescreen">
      <BaseTable
        v-model:pagination="pagination"
        :columns="columns"
        :data="pagedData"
        :loading="Boolean(loading)"
        :has-actions="false"
        :selectable="false"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Refresh } from '@iconoir/vue';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';
import SearchInput from '@/components/~global/SearchInput.vue';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
} from '@/types/pagination/pagination';
import type { IrcApplicantWorkingExperience } from '../ApplicantNotGenerated';

const props = defineProps<{
  items: IrcApplicantWorkingExperience[];
  loading?: boolean;
}>();

defineEmits<{
  refresh: [];
}>();

const searchKeyword = ref('');
const appliedSearch = ref('');

const pagination = ref<PaginationDto>({
  sortBy: '',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const formatPeriod = (item: IrcApplicantWorkingExperience) => {
  const start = [item.startMonth, item.startYear].filter(Boolean).join('/');
  const end = [item.endMonth, item.endYear].filter(Boolean).join('/');
  if (!start && !end) return '-';
  if (start && !end) return `${start} - Present`;
  if (!start && end) return end;
  return `${start} - ${end}`;
};

const formatSalary = (salary?: number | null) => {
  if (salary === null || salary === undefined) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(salary);
};

const columns: TableColumn<IrcApplicantWorkingExperience>[] = [
  {
    key: 'workingExperienceSequence',
    label: 'Seq',
    sortable: false,
    width: '80px',
  },
  { key: 'companyName', label: 'Company Name', sortable: false },
  { key: 'jobTitle', label: 'Job Title', sortable: false },
  {
    key: 'period',
    label: 'Period',
    sortable: false,
    field: formatPeriod,
  },
  {
    key: 'lastSalary',
    label: 'Last Salary',
    sortable: false,
    field: (row) => formatSalary(row.lastSalary),
  },
  {
    key: 'jobDescription',
    label: 'Job Description',
    sortable: false,
    truncate: true,
    showTooltip: true,
  },
  {
    key: 'achievement',
    label: 'Achievement',
    sortable: false,
    truncate: true,
    showTooltip: true,
  },
  {
    key: 'resignationCause',
    label: 'Resignation Cause',
    sortable: false,
    truncate: true,
    showTooltip: true,
  },
];

const filteredItems = computed(() => {
  const keyword = appliedSearch.value.trim().toLowerCase();
  if (!keyword) return props.items;
  return props.items.filter((item) =>
    [
      item.companyName,
      item.jobTitle,
      item.jobDescription,
      item.achievement,
      item.resignationCause,
      item.startYear,
      item.endYear,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(keyword))
  );
});

const pagedData = computed<PageDto<IrcApplicantWorkingExperience>>(() => {
  const totalElements = filteredItems.value.length;
  const pageSize = pagination.value.rowsPerPage || 10;
  const totalPages = Math.max(1, Math.ceil(totalElements / pageSize));
  const currentPage = Math.min(Math.max(1, pagination.value.page), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    content: filteredItems.value.slice(start, start + pageSize),
    pageNumber: currentPage - 1,
    pageSize,
    totalElements,
    totalPages,
    last: currentPage >= totalPages,
  };
});

const summaryText = computed(() =>
  appliedSearch.value
    ? `Filtered by Search (${filteredItems.value.length} of ${props.items.length} work experiences)`
    : `All IRC Work Experiences (${props.items.length})`
);

const applySearch = () => {
  appliedSearch.value = searchKeyword.value.trim();
  pagination.value.page = 1;
};

watch(
  () => props.items.length,
  () => {
    pagination.value.page = 1;
  }
);
</script>
