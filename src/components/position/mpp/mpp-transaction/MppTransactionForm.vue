<template>
  <AppForm id="mpp-transaction-form" @submit="$emit('submit')">
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <Dropdown
          label="Type"
          v-model="form.requestType"
          :disabled="!isEditMode"
          column-class="is-12"
          :options="recordTypeOptions"
          :rules="[required]"
        />

        <DatePicker
          label="Request Date"
          v-model="form.requestDate"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <DatePicker
          label="Effective Date"
          v-model="form.effectiveDate"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <div v-if="isSwitching" class="column is-12 has-text-grey is-size-7">
          Destination (Penerima)
        </div>

        <SingleSelect
          label="MPP Group Name Destination"
          v-model="form.mppIdDest"
          url="/api/hcadmin/mpps"
          label-key="name"
          value-key="id"
          placeholder="Type to search MPP..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.mppDest?.name || form.mppIdDest"
          :rules="[required]"
          @change="handleDestinationChange"
        />

        <template v-if="form.mppIdDest && destinationDetail">
          <DatePicker
            label="Destination Start Date"
            :model-value="destinationDetail.startDate"
            disabled
            column-class="is-6"
          />
          <DatePicker
            label="Destination End Date"
            :model-value="destinationDetail.endDate"
            disabled
            column-class="is-6"
          />
          <CompactField
            label="Destination Company Office"
            :model-value="destinationDetail.companyOfficeName"
            disabled
            column-class="is-6"
          />
        </template>

        <template v-if="isSwitching && form.mppIdDest">
          <div class="column is-12 has-text-grey is-size-7">
            Origin (Pemberi)
          </div>

          <SingleSelect
            label="MPP Group Name Origin"
            v-model="form.mppIdSource"
            url="/api/hcadmin/mpps"
            label-key="name"
            value-key="id"
            placeholder="Type to search MPP..."
            column-class="is-6"
            :searchable="true"
            :disabled="!isEditMode"
            :initial-label="form.mppSource?.name || form.mppIdSource"
            :rules="[required, activeOriginRule]"
            @change="handleOriginChange"
          />

          <template v-if="form.mppIdSource && originDetail">
            <DatePicker
              label="Origin Start Date"
              :model-value="originDetail.startDate"
              disabled
              column-class="is-6"
            />
            <DatePicker
              label="Origin End Date"
              :model-value="originDetail.endDate"
              disabled
              column-class="is-6"
            />
            <CompactField
              label="Origin Company Office"
              :model-value="originDetail.companyOfficeName"
              disabled
              column-class="is-6"
            />
          </template>
        </template>

        <CompactField
          label="Add / Switch"
          v-model.number="form.mppAddChanges"
          :disabled="!isEditMode"
          column-class="is-6"
          numeric-only
          :decimal-places="0"
          :rules="[required, nonNegativeAmountRule]"
        />
        <div
          v-if="Number(form.mppAddChanges) > 100"
          class="column is-12 has-text-danger is-size-7"
        >
          * Only numbers are allowed (1-100)
        </div>

        <template v-if="showCalculation">
          <div class="column is-12">
            <div class="columns is-mobile is-multiline calculation-grid">
              <div class="column is-6"></div>
              <div
                v-if="isSwitching"
                class="column is-3 has-text-centered has-text-weight-semibold"
              >
                Origin (Pemberi)
              </div>
              <div
                :class="[
                  isSwitching ? 'column is-3' : 'column is-6',
                  'has-text-centered',
                  'has-text-weight-semibold',
                ]"
              >
                Destination (Penerima)
              </div>

              <div class="column is-6">Total MPP</div>
              <div v-if="isSwitching" class="column is-3 has-text-centered">
                {{ formatAmount(originDetail?.mppFinal) }}
              </div>
              <div
                :class="[
                  isSwitching ? 'column is-3' : 'column is-6',
                  'has-text-centered',
                ]"
              >
                {{ formatAmount(destinationDetail?.mppFinal) }}
              </div>

              <div class="column is-6">Total MPE</div>
              <div v-if="isSwitching" class="column is-3 has-text-centered">
                {{ formatAmount(originDetail?.mpeFinal) }}
              </div>
              <div
                :class="[
                  isSwitching ? 'column is-3' : 'column is-6',
                  'has-text-centered',
                ]"
              >
                {{ formatAmount(destinationDetail?.mpeFinal) }}
              </div>

              <div class="column is-12 has-text-weight-semibold">
                Total MPP After {{ form.requestType }}
              </div>
              <div v-if="isSwitching" class="column is-6">Origin</div>
              <div v-if="isSwitching" class="column is-3 has-text-centered">
                {{ formatAmount(calculatedOrigin) }}
              </div>
              <div
                :class="[
                  isSwitching ? 'column is-3' : 'column is-6',
                  isSwitching ? 'has-text-centered' : '',
                ]"
              >
                <template v-if="!isSwitching">Destination</template>
                <span :class="{ 'ml-2': !isSwitching }">
                  {{ formatAmount(calculatedDestination) }}
                </span>
              </div>
            </div>
          </div>
        </template>

        <CompactField
          v-if="!isCreateMode"
          label="Reference No"
          v-model="form.requestNo"
          disabled
          column-class="is-6"
        />

        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-12"
          :rules="[required]"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection
      v-if="!isEditMode"
      title="System Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SystemInfo
          label="Created By"
          :name="form.createdBy"
          :date="form.createdDate"
          column-class="is-6"
        />
        <SystemInfo
          label="Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="MPP"
    label="MPP Transaction History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import AppForm from '@/components/~global/AppForm.vue';
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import DatePicker from '@/components/~global/DatePicker.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import SystemInfo from '@/components/~global/SystemInfo.vue';

import useValidation from '@/composables/validation';
import type { MppDetail } from '../mpp-detail/mpp-detail';

import { RecordType, type MppTransaction } from './mpp-transaction';
import type { MPP } from '../mpp';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import { paginationRequest } from '@/types/pagination/apiHelper';
import type { PageDto } from '@/types/pagination/pagination';

const props = defineProps<{
  form: MppTransaction;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();
const form = props.form;

defineEmits(['submit']);

const { required } = useValidation();
const destinationDetail = ref<MppDetail | null>(null);
const originDetail = ref<MppDetail | null>(null);

if (props.isCreateMode && !form.effectiveDate) {
  form.effectiveDate = getTodayDate();
}

const recordTypeOptions = Object.values(RecordType).map((value) => ({
  label: value,
  value,
}));

const isSwitching = computed(() => form.requestType === RecordType.Switching);
const showCalculation = computed(
  () =>
    Boolean(destinationDetail.value) &&
    (isSwitching.value ? Boolean(originDetail.value) : true)
);
const calculatedDestination = computed(
  () =>
    Number(destinationDetail.value?.mppFinal ?? 0) +
    Number(form.mppAddChanges ?? 0)
);
const calculatedOrigin = computed(
  () =>
    Number(originDetail.value?.mppFinal ?? 0) - Number(form.mppAddChanges ?? 0)
);

const nonNegativeAmountRule = (value: unknown) => {
  if (value === null || value === undefined || value === '') return 'Required';
  return Number(value) >= 0 || 'Add / Switch must be a positive number';
};

const activeDestinationRule = () => {
  return destinationDetail.value
    ? true
    : 'The selected MPP has no active detail for the transaction date';
};

const activeOriginRule = () => {
  if (form.mppIdSource && form.mppIdSource === form.mppIdDest) {
    return 'Origin and destination must be different MPP groups';
  }
  return true;
  // return originDetail.value
  //   ? true
  //   : 'The selected MPP has no active detail for the transaction date';
};

watch(
  () => form.effectiveDate,
  () => {
    destinationDetail.value = null;
    originDetail.value = null;
    setSnapshot('destination', null);
    setSnapshot('origin', null);
  }
);

let destinationHydrationRequest = 0;
watch(
  () => [form.mppIdDest, form.effectiveDate, form.mppDest?.name] as const,
  async ([mppId, effectiveDate]) => {
    const requestId = ++destinationHydrationRequest;
    if (!mppId || destinationDetail.value?.mppId === mppId) {
      return;
    }

    try {
      const detail = await findActiveMppDetail(
        mppId,
        effectiveDate ?? getTodayDate()
      );
      if (requestId === destinationHydrationRequest && detail) {
        applyDestinationDetail(detail);
      }
    } catch (error) {
      if (requestId === destinationHydrationRequest) {
        console.error('Failed to load the selected destination MPP.', error);
      }
    }
  },
  { immediate: true }
);

let originHydrationRequest = 0;
watch(
  () => [form.mppIdSource, form.effectiveDate, form.mppIdDest] as const,
  async ([mppId, effectiveDate]) => {
    const requestId = ++originHydrationRequest;
    if (!mppId || originDetail.value?.mppId === mppId) {
      return;
    }

    try {
      const detail = await findActiveMppDetail(
        mppId,
        effectiveDate ?? getTodayDate()
      );
      if (requestId === originHydrationRequest && detail) {
        applyOriginDetail(detail);
      }
    } catch (error) {
      if (requestId === originHydrationRequest) {
        console.error('Failed to load the selected origin MPP.', error);
      }
    }
  },
  { immediate: true }
);

watch(
  () => form.mppIdDest,
  (destinationMppId) => {
    originDetail.value = null;
    setSnapshot('origin', null);
    if (!destinationMppId) {
      form.mppIdSource = undefined;
      form.mppSource = undefined;
    }
  }
);

watch(
  () => form.requestType,
  (requestType, previousType) => {
    if (
      props.isEditMode &&
      previousType &&
      requestType !== RecordType.Switching
    ) {
      form.mppIdSource = undefined;
      form.mppSource = undefined;
      form.mppAwalSource = undefined;
      form.mppSwitchSource = undefined;
      form.mppAdditionalSource = undefined;
      form.mppFinalSource = undefined;
      form.mpeFinalSource = undefined;
      form.startDateSource = undefined;
      form.endDateSource = undefined;
      originDetail.value = null;
    }
  }
);

function setSnapshot(side: 'destination' | 'origin', detail: MppDetail | null) {
  if (side === 'destination') {
    form.mppAwal = detail?.mppAwal ?? undefined;
    form.mppSwitch = detail?.mppSwitch ?? undefined;
    form.mppAdditional = detail?.mppAdditional ?? undefined;
    form.mppFinal = detail?.mppFinal ?? undefined;
    form.mpeFinal = detail?.mpeFinal ?? undefined;
    form.startDate = detail?.startDate ?? undefined;
    form.endDate = detail?.endDate ?? undefined;
    return;
  }

  form.mppAwalSource = detail?.mppAwal ?? undefined;
  form.mppSwitchSource = detail?.mppSwitch ?? undefined;
  form.mppAdditionalSource = detail?.mppAdditional ?? undefined;
  form.mppFinalSource = detail?.mppFinal ?? undefined;
  form.mpeFinalSource = detail?.mpeFinal ?? undefined;
  form.startDateSource = detail?.startDate ?? undefined;
  form.endDateSource = detail?.endDate ?? undefined;
}

function handleDestinationChange(mpp: MPP | null) {
  destinationDetail.value = null;
  form.mppDest = mpp ?? undefined;
  setSnapshot('destination', null);
}

function applyDestinationDetail(detail: MppDetail) {
  destinationDetail.value = detail;
  setSnapshot('destination', detail);
}

function handleOriginChange(mpp: MPP | null) {
  originDetail.value = null;
  form.mppSource = mpp ?? undefined;
  setSnapshot('origin', null);
}

function applyOriginDetail(detail: MppDetail) {
  originDetail.value = detail;
  setSnapshot('origin', detail);
}

function dateOnly(value: string | number | Date): number {
  let date: Date;
  if (value instanceof Date || typeof value === 'number') {
    date = new Date(value);
  } else {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    date = match
      ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
      : new Date(value);
  }
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ).getTime();
}

async function findActiveMppDetail(
  mppId: string,
  effectiveDate: string | number | Date
): Promise<MppDetail | null> {
  let page = 1;
  let lastPage = false;
  const selectedDate = dateOnly(effectiveDate);

  while (!lastPage) {
    const response = await paginationRequest<MppDetail>(
      '/api/hcadmin/mpp-details',
      {
        pagination: {
          page,
          rowsPerPage: 100,
          sortBy: 'startDate',
          descending: true,
        },
        params: new URLSearchParams([['mppId', mppId]]),
      }
    );
    const pageData: PageDto<MppDetail> = response.data;
    const selected = pageData.content.find((detail) => {
      if (!detail.startDate) return false;
      const startsOn = dateOnly(detail.startDate);
      const endsOn = detail.endDate ? dateOnly(detail.endDate) : Infinity;
      return startsOn <= selectedDate && endsOn >= selectedDate;
    });
    if (selected) return selected;

    lastPage = pageData.last;
    page += 1;
  }

  return null;
}

function getTodayDate(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatAmount(value: number | null | undefined) {
  return value === null || value === undefined ? '-' : value;
}
</script>

<style scoped>
.calculation-grid {
  padding: 0.75rem 0;
  border-top: 1px solid var(--color-grey-200);
  border-bottom: 1px solid var(--color-grey-200);
}
</style>
