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
import type { IrcApplicantFamily } from '../ApplicantNotGenerated';

const props = defineProps<{
  items: IrcApplicantFamily[];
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

const formatDate = (value?: string | null) => {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toISOString().slice(0, 10);
};

const columns: TableColumn<IrcApplicantFamily>[] = [
  { key: 'familyName', label: 'Name', sortable: false },
  { key: 'familyRelationship', label: 'Relationship', sortable: false },
  { key: 'childOrder', label: 'Child Order', sortable: false, width: '110px' },
  { key: 'gender', label: 'Gender', sortable: false, width: '110px' },
  { key: 'familyBirthPlace', label: 'Birth Place', sortable: false },
  {
    key: 'familyDateOfBirth',
    label: 'Date of Birth',
    sortable: false,
    field: (row) => formatDate(row.familyDateOfBirth),
  },
  { key: 'maritalStatus', label: 'Marital Status', sortable: false },
  { key: 'nationality', label: 'Nationality', sortable: false },
  { key: 'familyNik', label: 'NIK', sortable: false },
  { key: 'familyCardNo', label: 'Family Card No', sortable: false },
];

const filteredItems = computed(() => {
  const keyword = appliedSearch.value.trim().toLowerCase();
  if (!keyword) return props.items;
  return props.items.filter((item) =>
    [
      item.familyName,
      item.familyRelationship,
      item.familyBirthPlace,
      item.gender,
      item.maritalStatus,
      item.nationality,
      item.familyNik,
      item.familyCardNo,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(keyword))
  );
});

const pagedData = computed<PageDto<IrcApplicantFamily>>(() => {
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
    ? `Filtered by Search (${filteredItems.value.length} of ${props.items.length} family members)`
    : `All IRC Families (${props.items.length})`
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
