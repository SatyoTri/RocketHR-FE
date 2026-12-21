<template>
  <div class="column is-12">
    <CollabsibleSection
      title="Current Assignment Information"
      :default-open="false"
    >
      <div class="columns is-multiline is-variable is-1">
        <SingleSelect
          label="Work Location Name"
          v-model="form.locationId"
          :disabled="!isEditMode"
          column-class="is-6"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search work location..."
          :searchable="true"
          :initial-label="form.location?.name"
          redirect-route-name="work-location-detail"
        />

        <SingleSelect
          label="Grade"
          v-model="form.gradeId"
          url="/api/hcadmin/grades"
          label-key="name"
          value-key="id"
          placeholder="Type to search grade..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.grade?.name"
          redirect-route-name="grade-detail"
        />

        <SingleSelect
          label="Company Office"
          v-model="form.companyOfficeId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search company office..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.companyOffice?.name"
          redirect-route-name="work-location-detail"
        />

        <SingleSelect
          label="Tax Location"
          v-model="form.taxLocationId"
          url="/api/hcadmin/tax-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search tax location..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.taxLocation?.name"
          redirect-route-name="tax-location-detail"
        />

        <SingleSelect
          label="Home Base"
          v-model="form.homeBaseId"
          url="/api/hcadmin/work-locations"
          label-key="name"
          value-key="id"
          placeholder="Type to search home base..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.homeBase?.name"
          redirect-route-name="work-location-detail"
        />

        <SingleSelect
          label="Cost Center"
          v-model="form.costCenterId"
          url="/api/hcadmin/cost-centers"
          label-key="name"
          value-key="id"
          placeholder="Type to search cost center..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.costCenter?.name"
          redirect-route-name="cost-center-detail"
        />

        <SingleSelect
          label="Organization"
          v-model="form.organizationId"
          url="/api/hcadmin/organizations"
          label-key="name"
          value-key="id"
          placeholder="Type to search organization..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="formatOrganizationLabel(form.organization)"
          redirect-route-name="organization-detail"
        />

        <SingleSelect
          label="Loan"
          v-model="form.loanId"
          url="/api/hcadmin/loans"
          label-key="name"
          value-key="id"
          placeholder="Type to search loan..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
        />

        <SingleSelect
          label="Job Title"
          v-model="form.jobTitleId"
          url="/api/hcadmin/job-titles"
          label-key="name"
          value-key="id"
          placeholder="Type to search job title..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="form.jobTitle?.name"
          redirect-route-name="job-title-detail"
        />

        <SingleSelect
          label="Position"
          v-model="form.positionId"
          url="/api/hcadmin/positions"
          label-key="name"
          value-key="id"
          placeholder="Type to search position..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isEditMode"
          :initial-label="formatPositionLabel(form.position)"
          redirect-route-name="position-detail"
        />

        <SingleSelect
          label="Position Level"
          v-model="form.positionLevelId"
          url="/api/hcadmin/slas"
          label-key="name"
          value-key="id"
          placeholder="Type to search position level..."
          column-class="is-6"
          :disabled="!isEditMode"
          :initial-label="form.positionLevel?.name"
          redirect-route-name="sla-detail"
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import type { MonthToDateHeader } from '../month-to-date-header';
import {
  formatOrganizationLabel,
  formatPositionLabel,
} from '@/utils/dropdownLabelFormatter';

defineProps<{
  form: MonthToDateHeader;
  isEditMode: boolean;
}>();
</script>
