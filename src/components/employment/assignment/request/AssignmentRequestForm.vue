<template>
  <AppForm id="assignment-request-form" @submit="$emit('submit')">
    <!-- ========================================== -->
    <!-- INFORMATION                                -->
    <!-- ========================================== -->
    <CollabsibleSection title="Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <!-- Row 1: Request Transaction Reference No. | Request Date -->
        <CompactField
          label="Request Transaction Reference No."
          v-model="form.requestNo"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="Request Date"
          v-model="form.requestDate"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <!-- Row 2: Letter No | Start Date -->
        <CompactField
          label="Letter No"
          v-model="form.letterNumber"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <DatePicker
          label="Start Date"
          v-model="form.startDate"
          :disabled="!isEditMode"
          :rules="[required]"
          column-class="is-6"
        />

        <!-- Row 3: Employee No. | End Date -->
        <SingleSelect
          label="Employee No."
          v-model="form.employmentId"
          url="/api/hcadmin/employments"
          label-key="name"
          :label-formatter="
            (item) =>
              item.employee?.name
                ? `${item.name} - ${item.employee.name}`
                : item.name
          "
          value-key="id"
          placeholder="Type to search employment..."
          column-class="is-6"
          :searchable="true"
          :disabled="!isCreateMode || isLocked"
          :initial-label="
            form.employment
              ? form.employment.employee?.name
                ? `${form.employment.name} - ${form.employment.employee.name}`
                : form.employment.name
              : undefined
          "
          :rules="[required]"
          redirect-route-name="employment-detail"
        />

        <DatePicker
          label="End Date"
          v-model="form.endDate"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 4: Full Name | ExternalID -->
        <CompactField
          label="Full Name"
          :model-value="form.employment?.employee?.name"
          :disabled="true"
          column-class="is-6"
        />

        <CompactField
          label="ExternalID"
          v-model="form.payrollNameExtId"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 5: Record Type (Type) -->
        <CompactField
          label="Record Type"
          v-model="form.type"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <div class="column is-6 is-hidden-mobile"></div>

        <!-- Row 6: Transaction Type (Action Request) -->
        <CompactField
          label="Transaction Type"
          v-model="form.actionRequest"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- ASSIGNMENT INFORMATION (PREVIOUS & NEW)    -->
    <!-- ========================================== -->
    <CollabsibleSection title="Assignment Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <!-- Row 1: Previous Assignment | New Assignment -->
        <CompactField
          label="Previous Assignment"
          v-model="form.previousAssignment"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Assignment"
          v-model="form.newAssignment"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 2: Previous Position | New Position -->
        <CompactField
          label="Previous Position"
          v-model="form.previousPosition"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Position"
          v-model="form.newPosition"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 3: Previous Work Unit | New Work Unit -->
        <CompactField
          label="Previous Work Unit"
          v-model="form.previousWorkUnit"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Work Unit"
          v-model="form.newWorkUnit"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 4: Previous Division/Region | New Division/Region -->
        <CompactField
          label="Previous Division/Region"
          v-model="form.previousDivisionRegion"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Division/Region"
          v-model="form.newDivisionRegion"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 5: Previous Job Grade | New Job Grade -->
        <CompactField
          label="Previous Job Grade"
          v-model="form.previousJobGrade"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Job Grade"
          v-model="form.newJobGrade"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 6: Previous Atasan Langsung | New Atasan Langsung -->
        <CompactField
          label="Previous Atasan Langsung"
          v-model="form.previousDirectSupervisor"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Atasan Langsung"
          v-model="form.newDirectSupervisor"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Previous Pimpinan Unit Kerja"
          v-model="form.previousWorkingUnit"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Pimpinan Unit Kerja"
          v-model="form.newWorkingUnit"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 8: Previous Status Penugasan | New Status Penugasan -->
        <CompactField
          label="Previous Status Penugasan"
          v-model="form.previousAssignmentStatus"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Status Penugasan"
          v-model="form.newAssignmentStatus"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 9: Previous Status Kepegawaian | New Status Kepegawaian -->
        <CompactField
          label="Previous Status Kepegawaian"
          v-model="form.previousEmploymentStatus"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Status Kepegawaian"
          v-model="form.newEmploymentStatus"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 10: Previous Home Base | New Home Base -->
        <CompactField
          label="Previous Home Base"
          v-model="form.previousHomebase"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Home Base"
          v-model="form.newHomebase"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <!-- Row 11: Previous Company Office | New Company Office -->
        <CompactField
          label="Previous Company Office"
          v-model="form.previousCompanyOffice"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="New Company Office"
          v-model="form.newCompanyOffice"
          :disabled="!isEditMode"
          column-class="is-6"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- ADDITIONAL INFORMATION                    -->
    <!-- ========================================== -->
    <CollabsibleSection title="Additional Information" :default-open="false">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Status"
          v-model="form.status"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactField
          label="Mutation Type"
          v-model="form.chgMutationType"
          :disabled="!isEditMode"
          column-class="is-6"
        />

        <CompactTextArea
          label="Remark"
          v-model="form.remark"
          :disabled="!isEditMode"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>

    <!-- ========================================== -->
    <!-- SYSTEM INFORMATION                        -->
    <!-- ========================================== -->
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
</template>

<script setup lang="ts">
import SystemInfo from '@/components/~global/SystemInfo.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CollabsibleSection from '@/components/employee/employee-detail/CollabsibleSection.vue';
import { AssignmentRequest } from './assignmet-request';

defineProps<{
  form: AssignmentRequest;
  isEditMode: boolean;
  isCreateMode: boolean;
  isLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
