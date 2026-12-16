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

        <div v-if="canSyncToEmployee" class="level-item">
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-sync"
            :loading="syncing"
            permission="employee.employee-list.create"
            @click="$emit('sync')"
          >
            Sync to Employee
          </Button>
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
import type { IrcApplicantAddress } from '../ApplicantNotGenerated';

const props = defineProps<{
  items: IrcApplicantAddress[];
  loading?: boolean;
  syncing?: boolean;
  canSyncToEmployee?: boolean;
}>();

defineEmits<{
  refresh: [];
  sync: [];
}>();

const searchKeyword = ref('');
const appliedSearch = ref('');

const pagination = ref<PaginationDto>({
  sortBy: '',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

const columns: TableColumn<IrcApplicantAddress>[] = [
  { key: 'addressType', label: 'Address Type', sortable: false },
  {
    key: 'primaryFlag',
    label: 'Address Status',
    sortable: false,
    field: (row) => row.primaryFlag || row.addressStatus || '-',
  },
  { key: 'stayStatus', label: 'Stay Status', sortable: false },
  {
    key: 'address',
    label: 'Address',
    sortable: false,
    truncate: true,
    showTooltip: true,
  },
  { key: 'rt', label: 'RT', sortable: false, width: '80px' },
  { key: 'rw', label: 'RW', sortable: false, width: '80px' },
  { key: 'subDistrict', label: 'Sub District', sortable: false },
  { key: 'district', label: 'District', sortable: false },
  { key: 'city', label: 'City', sortable: false },
  { key: 'province', label: 'Province', sortable: false },
  { key: 'country', label: 'Country', sortable: false },
  { key: 'zipCode', label: 'Postal Code', sortable: false },
  { key: 'phone', label: 'Phone', sortable: false },
];

const filteredItems = computed(() => {
  const keyword = appliedSearch.value.trim().toLowerCase();
  if (!keyword) return props.items;
  return props.items.filter((item) =>
    [
      item.addressType,
      item.primaryFlag,
      item.addressStatus,
      item.stayStatus,
      item.address,
      item.rt,
      item.rw,
      item.subDistrict,
      item.district,
      item.city,
      item.province,
      item.country,
      item.zipCode,
      item.phone,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(keyword))
  );
});

const pagedData = computed<PageDto<IrcApplicantAddress>>(() => {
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
    ? `Filtered by Search (${filteredItems.value.length} of ${props.items.length} addresses)`
    : `All IRC Addresses (${props.items.length})`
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
