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
import type { IrcApplicantEducation } from '../ApplicantNotGenerated';

const props = defineProps<{
  items: IrcApplicantEducation[];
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

const formatGpa = (row: IrcApplicantEducation) => {
  if (row.gpa === null || row.gpa === undefined) return '-';
  if (row.gpaScale === null || row.gpaScale === undefined) {
    return String(row.gpa);
  }
  return `${row.gpa} / ${row.gpaScale}`;
};

const columns: TableColumn<IrcApplicantEducation>[] = [
  { key: 'educationType', label: 'Education Type', sortable: false },
  { key: 'institutionName', label: 'Institution Name', sortable: false },
  { key: 'faculty', label: 'Faculty', sortable: false },
  { key: 'major', label: 'Major', sortable: false },
  { key: 'startYear', label: 'Start Year', sortable: false, width: '110px' },
  { key: 'endYear', label: 'End Year', sortable: false, width: '110px' },
  {
    key: 'gpa',
    label: 'GPA',
    sortable: false,
    width: '120px',
    field: formatGpa,
  },
  { key: 'city', label: 'City', sortable: false },
  { key: 'stateOrProvince', label: 'Province', sortable: false },
  { key: 'country', label: 'Country', sortable: false },
];

const filteredItems = computed(() => {
  const keyword = appliedSearch.value.trim().toLowerCase();
  if (!keyword) return props.items;
  return props.items.filter((item) =>
    [
      item.educationType,
      item.institutionName,
      item.faculty,
      item.major,
      item.startYear,
      item.endYear,
      item.city,
      item.stateOrProvince,
      item.country,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(keyword))
  );
});

const pagedData = computed<PageDto<IrcApplicantEducation>>(() => {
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
    ? `Filtered by Search (${filteredItems.value.length} of ${props.items.length} educations)`
    : `All IRC Educations (${props.items.length})`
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
