<template>
  <AppForm id="form-surat-filter" @submit="handleShowData">
    <CollabsibleSection title="Information" :default-open="true">
      <div class="columns is-variable is-5 mb-0">
        <!-- Kolom Kiri: Type & Sub Type -->
        <div class="column is-6">
          <div class="columns is-multiline is-variable is-1">
            <Dropdown
              label="Type"
              v-model="filters.type"
              column-class="is-12"
              :options="typeOptions"
              :initial-label="selectedTypeLabel"
              :rules="[required]"
            />

            <Dropdown
              label="Sub Type"
              v-model="filters.subType"
              column-class="is-12"
              :disabled="!filters.type || filters.type === 'None'"
              :options="availableSubTypes"
              :initial-label="selectedSubTypeLabel"
              :rules="[required]"
            />

            <!-- Hanya Reference Letter -->
            <CheckBox
              v-if="showAddressOption"
              label="Show on Address"
              type="checkbox"
              v-model="filters.showOnAddress"
              column-class="is-12"
            />
          </div>
        </div>

        <!-- Kolom Kanan: Filter By & Date / NIP -->
        <div class="column is-6">
          <div class="columns is-multiline is-variable is-1">
            <Dropdown
              label="Filter By"
              v-model="filters.filterBy"
              column-class="is-12"
              :options="filterByOptions"
              :initial-label="selectedFilterByLabel"
              :rules="[required]"
            />

            <!-- Filter Date -->
            <template v-if="isDateFilter">
              <DatePicker
                label="From"
                v-model="filters.startDate"
                column-class="is-6"
                :rules="[required]"
              />

              <DatePicker
                label="To"
                v-model="filters.endDate"
                column-class="is-6"
              />
            </template>

            <!-- Filter NIP -->
            <SingleSelect
              v-else-if="isNipFilter"
              label="NIP"
              v-model="filters.employeeId"
              url="/api/hcadmin/employees"
              label-key="name"
              value-key="id"
              placeholder="Type to search employee..."
              column-class="is-12"
              :searchable="true"
            />
          </div>
        </div>
      </div>

      <!-- Footer Action -->
      <div class="is-flex is-justify-content-flex-end mt-3">
        <button
          type="submit"
          class="button custom-submit-btn is-small px-4"
          :class="{ 'is-loading': props.isLoading }"
          :disabled="!isFormValid || props.isLoading"
        >
          Show Data
        </button>
      </div>
    </CollabsibleSection>
  </AppForm>
</template>

<script setup lang="ts">
import { reactive, computed, watch } from 'vue';

import AppForm from '@/components/~global/AppForm.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';

import useValidation from '@/composables/validation';

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormSuratFilterState {
  type: string;
  subType: string;
  filterBy: string;
  employeeId: string;
  startDate: string | number | null;
  endDate: string | number | null;
  showOnAddress: boolean;
}

const typeOptions: SelectOption[] = [
  { label: '--None--', value: 'None' },
  { label: 'Surat Peringatan', value: 'Surat Peringatan' },
  { label: 'Surat Keputusan', value: 'Surat Keputusan' },
  { label: 'Surat Perjanjian Kerja', value: 'Surat Perjanjian Kerja' },
  { label: 'Surat Keterangan', value: 'Surat Keterangan' },
  { label: 'Surat Addendum', value: 'Surat Addendum' },
];

const subTypeMap: Record<string, SelectOption[]> = {
  'Surat Peringatan': [
    { label: 'Surat Teguran Tertulis', value: 'STT' },
    { label: 'Surat Peringatan I', value: 'SP I' },
    { label: 'Surat Peringatan II', value: 'SP II' },
    { label: 'Surat Peringatan III', value: 'SP III' },
  ],

  'Surat Keputusan': [
    { label: 'Demosi', value: 'Demotion' },
    { label: 'Promosi', value: 'Promotion' },
    {
      label: 'Mutasi',
      value: 'Mutasi Tanpa Perubahan Salary',
    },
    { label: 'Rangkap Pegawai', value: 'Rangkap Pegawai' },
    { label: 'Promosi Grade', value: 'Promosi Grade' },
    {
      label: 'Pengangkatan Karyawan',
      value: 'Pengangkatan Karyawan',
    },
  ],

  'Surat Perjanjian Kerja': [
    { label: 'PKWT', value: 'PKWT Kantor Pusat' },
    { label: 'PKWTT', value: 'PKWTT Kantor Pusat' },
    { label: 'PKWTT untuk MT', value: 'PKWTT untuk MT' },
    {
      label: 'Perjanjian Program Pendidikan',
      value: 'Perjanjian Program Pendidikan',
    },
  ],

  'Surat Keterangan': [
    { label: 'Surat Pengajuan', value: 'Reference Letter' },
    { label: 'Surat Resign PHK', value: 'Surat Resign PHK' },
    { label: 'Surat Resign Normal', value: 'Surat Resign Normal' },
  ],

  'Surat Addendum': [
    {
      label: 'Perpanjangan Kontrak',
      value: 'Addendum PKWT Tanpa Perubahan Salary',
    },
    {
      label: 'Rotasi',
      value: 'Rotasi Tanpa Perubahan Salary',
    },
  ],
};

const filterByOptions: SelectOption[] = [
  { label: '--None--', value: 'None' },
  { label: 'Date', value: 'Date' },
  { label: 'NIP', value: 'NIP' },
];

const props = withDefaults(
  defineProps<{
    isLoading?: boolean;
  }>(),
  {
    isLoading: false,
  }
);

const emit = defineEmits<{
  (e: 'search', payload: FormSuratFilterState): void;
  (e: 'change-type', value: string): void;
  (e: 'change-sub-type', value: string): void;
}>();

const { required } = useValidation();

const filters = reactive<FormSuratFilterState>({
  type: 'None',
  subType: '',
  filterBy: 'None',
  employeeId: '',
  startDate: '',
  endDate: '',
  showOnAddress: false,
});

const availableSubTypes = computed<SelectOption[]>(() => {
  if (!filters.type || filters.type === 'None') {
    return [];
  }

  return subTypeMap[filters.type] || [];
});

const selectedTypeLabel = computed(
  () => typeOptions.find((option) => option.value === filters.type)?.label ?? ''
);

const selectedSubTypeLabel = computed(
  () =>
    availableSubTypes.value.find((option) => option.value === filters.subType)
      ?.label ?? ''
);

const selectedFilterByLabel = computed(
  () =>
    filterByOptions.find((option) => option.value === filters.filterBy)
      ?.label ?? ''
);

const isDateFilter = computed(() => filters.filterBy === 'Date');

const isNipFilter = computed(() => filters.filterBy === 'NIP');

const showAddressOption = computed(
  () =>
    filters.type === 'Surat Keterangan' &&
    filters.subType === 'Reference Letter'
);

const isFormValid = computed(() => {
  if (!filters.type || filters.type === 'None') {
    return false;
  }

  if (!filters.subType) {
    return false;
  }

  if (filters.filterBy !== 'Date' && filters.filterBy !== 'NIP') {
    return false;
  }

  if (isDateFilter.value) {
    if (!filters.startDate) {
      return false;
    }

    if (
      filters.endDate &&
      Number(filters.endDate) < Number(filters.startDate)
    ) {
      return false;
    }
  }

  if (isNipFilter.value && !filters.employeeId) {
    return false;
  }

  return true;
});

watch(
  () => filters.type,
  (newValue) => {
    filters.subType = '';
    filters.showOnAddress = false;

    emit('change-type', newValue);
  }
);

watch(
  () => filters.subType,
  (newValue) => {
    if (
      filters.type !== 'Surat Keterangan' ||
      newValue !== 'Reference Letter'
    ) {
      filters.showOnAddress = false;
    }

    emit('change-sub-type', newValue);
  }
);

watch(
  () => filters.filterBy,
  () => {
    // Tidak melakukan reset nilai filter.
  }
);

const handleShowData = () => {
  if (!isFormValid.value) return;

  emit('search', { ...filters });
};
</script>

<style scoped lang="scss">
.custom-submit-btn {
  height: 2.35rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.8rem;
  background-color: #2563eb;
  border-color: transparent;
  color: #ffffff;

  &:disabled {
    background-color: #e5e7eb;
    color: #9ca3af;
    opacity: 1;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    background-color: #1d4ed8;
  }
}
</style>
