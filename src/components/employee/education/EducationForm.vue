<template>
  <AppForm id="education-form" @submit="$emit('submit')">
    <CollabsibleSection title="Education Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          v-if="!isEditMode"
          label="Education Code"
          v-model="form.educationCode"
          :disabled="!isEditMode"
          column-class="is-4"
        />
        <SingleSelect
          label="Employee"
          v-model="form.employeeId"
          url="/api/hcadmin/employees"
          label-key="name"
          value-key="id"
          placeholder="Type to search employees..."
          column-class="is-4"
          :searchable="true"
          :disabled="isEmployeeSelectDisabled"
          :rules="[required]"
          :initial-label="form.fullName"
          redirect-route-name="employee-detail"
        />

        <SingleSelect
          v-if="!isEditMode && !isCreateMode"
          label="Employee No"
          :model-value="form.employmentId"
          url="/api/hcadmin/employments"
          label-key="name"
          value-key="id"
          placeholder="-"
          column-class="is-4"
          :disabled="true"
          :initial-label="form.employmentName"
          redirect-route-name="employment-detail"
        />

        <CompactField
          label="Institution Name"
          v-model="form.institutionName"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-4"
        />

        <Dropdown
          label="Education Type"
          v-model="form.educationType"
          :options="educationTypeOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-4"
          :initial-label="form.educationType"
        />

        <CompactField
          label="Faculty"
          v-model="form.faculty"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-4"
        />

        <CompactField
          label="Major"
          v-model="form.major"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-4"
        />

        <CompactField
          label="Specialization"
          v-model="form.specialization"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CompactField
          label="Skill Ability"
          v-model="form.skillAbility"
          :disabled="!isEditMode"
          column-class="is-4"
        />

        <CheckBox
          label="Is Default"
          v-model="form.isDefault"
          :disabled="!isEditMode"
          column-class="is-4"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Location" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Country"
          v-model="form.country"
          url="/api/hcadmin/countries"
          label-key="name"
          value-key="name"
          placeholder="Select country..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.country"
          @change="handleCountryChange"
        />

        <SingleSelect
          :key="`state-${selectedCountryId || 'all'}`"
          label="State/Province"
          v-model="form.stateOrProvince"
          :url="
            selectedCountryId
              ? `/api/hcadmin/states?countryId=${selectedCountryId}`
              : '/api/hcadmin/states'
          "
          label-key="name"
          value-key="name"
          placeholder="Select state/province..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.stateOrProvince"
          @change="handleStateChange"
        />

        <SingleSelect
          :key="`city-${selectedStateId || 'all'}`"
          label="City"
          v-model="form.city"
          :url="
            selectedStateId
              ? `/api/hcadmin/cities?stateId=${selectedStateId}`
              : '/api/hcadmin/cities'
          "
          label-key="name"
          value-key="name"
          placeholder="Select city..."
          column-class="is-4"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.city"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Education Period" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <Dropdown
          label="Start Month"
          v-model="form.startMonth"
          :options="monthOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-3"
          :initial-label="form.startMonth"
        />

        <Dropdown
          label="Start Year"
          v-model="form.startYear"
          :options="yearOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-3"
          :rules="[required]"
        />

        <Dropdown
          label="End Month"
          v-model="form.endMonth"
          :options="monthOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-3"
          :initial-label="form.endMonth"
        />

        <Dropdown
          label="End Year"
          v-model="form.endYear"
          :options="yearOptions"
          label-key="label"
          value-key="value"
          :disabled="!isEditMode"
          column-class="is-3"
          :rules="[required]"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Academic & Certification" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="GPA Scale"
          v-model="form.gpaScale"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="GPA"
          v-model="form.gpa"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Certification No"
          v-model="form.certificationNo"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Certificate Date"
          v-model="form.certificateDate"
          type="date"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <CompactField
          label="Dissertation Title"
          v-model="form.desertationTitle"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <!-- System Information -->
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
  <CollabsibleSection
    v-if="!isEditMode && form.id"
    title="Education History"
    :default-open="false"
  >
    <HistoryTable
      type="employee"
      label=""
      :entity-id="form.id"
      :show-divider="true"
    />
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import AppForm from '@/components/~global/AppForm.vue';
import { EducationType, EducationDto } from './education';
import useValidation from '@/composables/validation';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';
import type { Employee } from '../Employee';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import CheckBox from '@/components/~global/CheckBox.vue';
import CollabsibleSection from '../employee-detail/CollabsibleSection.vue';

const props = withDefaults(
  defineProps<{
    form: EducationDto;
    isEditMode: boolean;
    isCreateMode: boolean;
    isLocked?: boolean;
    employeeSelectDisabled?: boolean;
  }>(),
  {
    employeeSelectDisabled: false,
  }
);

defineEmits(['submit']);

const { required } = useValidation();

const selectedCountryId = ref<string | null>(null);
const selectedStateId = ref<string | null>(null);

const handleCountryChange = (country: { id?: string } | null) => {
  selectedCountryId.value = country?.id ?? null;
  selectedStateId.value = null;
  props.form.stateOrProvince = null;
  props.form.city = null;
};

const handleStateChange = (state: { id?: string } | null) => {
  selectedStateId.value = state?.id ?? null;
  props.form.city = null;
};

const isEmployeeSelectDisabled = computed(
  () =>
    props.employeeSelectDisabled ||
    !props.isEditMode ||
    !props.isCreateMode ||
    props.isLocked
);

const currentYear = new Date().getFullYear();

const yearOptions = Array.from({ length: 50 }, (_, i) => {
  const year = currentYear - i;
  return {
    value: String(year),
    label: String(year),
  };
});

const monthOptions = [
  { value: '1', label: 'January' },
  { value: '2', label: 'February' },
  { value: '3', label: 'March' },
  { value: '4', label: 'April' },
  { value: '5', label: 'May' },
  { value: '6', label: 'June' },
  { value: '7', label: 'July' },
  { value: '8', label: 'August' },
  { value: '9', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
];

const educationTypeOptions = Object.values(EducationType).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const route = useRoute();

const employeeIdFromUrl = computed(() => route.params.id as string);

const getEmployeeDetail = async () => {
  if (!employeeIdFromUrl.value) {
    return;
  }

  try {
    const response = await api.get<DefaultResponse<Employee>>(
      `/api/hcadmin/employees/${employeeIdFromUrl.value}`
    );

    props.form.employeeId = employeeIdFromUrl.value;
    props.form.fullName = response.data.name;
  } catch (error) {
    console.error('Failed get employee detail', error);
  }
};

onMounted(() => {
  if (props.isCreateMode && employeeIdFromUrl.value) {
    void getEmployeeDetail();
  }
});
</script>

<style scoped></style>
