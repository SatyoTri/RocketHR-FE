<template>
  <AppForm id="organization-form" @submit="$emit('submit')">
    <!-- General Information -->
    <CollabsibleSection title="General Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Company"
          v-model="form.companyId"
          url="/api/hcadmin/companies"
          label-key="name"
          value-key="id"
          placeholder="Type to search company..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :rules="[required]"
          :initial-label="form.company?.name"
        />

        <CompactField
          label="Organization ID"
          v-model="form.organizationCode"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Organization Name"
          v-model="form.name"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <Dropdown
          label="Organization Type"
          v-model="form.organizationType"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
          :options="organizationType"
          :initial-label="form.organizationType"
        />

        <SingleSelect
          label="Organization Group"
          v-model="form.organizationGroupId"
          url="/api/hcadmin/organization-groups"
          label-key="name"
          value-key="id"
          placeholder="Type to search organization group..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode || isFormOrganizationGroup"
          :initial-label="form.organizationGroup?.name"
        />

        <SingleSelect
          label="Cost Center"
          v-model="form.costCenterId"
          url="/api/hcadmin/cost-centers"
          label-key="code"
          value-key="id"
          placeholder="Type to search cost center..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.costCenter?.code"
        />

        <CompactField
          label="Work Unit"
          v-model="form.workUnit"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <DatePicker
          label="Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- Hierarchy & Structure Information -->
    <CollabsibleSection
      title="Hierarchy & Structure Information"
      :default-open="true"
    >
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Parent Organization"
          v-model="form.organizationParentId"
          url="/api/hcadmin/organizations"
          label-key="name"
          value-key="id"
          placeholder="Search parent org..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="formatOrganizationLabel(form.organizationParent)"
        />

        <CompactField
          label="Organization Structure Name"
          v-model="form.organizationStructureName"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <CompactField
          label="Structure Version"
          v-model="form.organizationStructureVersion"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <Dropdown
          label="Organization Level Code"
          v-model="form.organizationLevelCode"
          :options="organizationLevelCode"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
          label-key="label"
          value-key="value"
          :initial-label="form.organizationLevelCode"
        />

        <CompactField
          label="Organization Level"
          type="number"
          v-model="form.organizationLevel"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
        />

        <CompactField
          label="Organization Order"
          v-model="form.organizationSubLevel"
          :disabled="!isEditMode"
          column-class="is-6"
          :rules="[required]"
          :inital-label="form.organizationSubLevel"
        />
      </div>
    </CollabsibleSection>

    <!-- Additional Information -->
    <CollabsibleSection title="Additional Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <ToggleButton
          label="Is Acitve"
          v-model="form.isActive"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <ToggleButton
          label="Is Neck"
          v-model="form.isNeck"
          :disabled="!isEditMode"
          column-class="is-3"
        />

        <ToggleButton
          label="Is Solid Line"
          v-model="form.isSolidLine"
          :disabled="!isEditMode"
          column-class="is-3"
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
          label="Last Modified By"
          :name="form.modifiedBy"
          :date="form.modifiedDate"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>
  </AppForm>

  <HistoryTable
    v-if="!isEditMode && form.id"
    type="organization"
    label="Organization History"
    :entity-id="form.id"
    :show-divider="true"
    class="mt-3"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { Organization } from './organization';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import { OrganizationType, OrganizationLevelCode } from './organization';
import Dropdown from '@/components/~global/Dropdown.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';
import ToggleButton from '@/components/~global/ToggleButton.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import { formatOrganizationLabel } from '@/utils/dropdownLabelFormatter';

const props = defineProps<{
  form: Organization;
  isEditMode: boolean;
  isCreateMode: boolean;
}>();

defineEmits(['submit']);

const route = useRoute();
const isFormOrganizationGroup = computed(
  () => !!route.query.organizationGroupId
);

const { required } = useValidation();

const organizationType = Object.values(OrganizationType).map((value) => ({
  label: value,
  value,
}));

const organizationLevelCode = Object.values(OrganizationLevelCode).map(
  (value) => ({
    label: value,
    value,
  })
);
</script>
