<template>
  <div>
    <CollabsibleSection title="Personal Information" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Applicant No"
          :model-value="applicant?.applicantNo ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Full Name"
          :model-value="applicant?.fullName ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Gender"
          :model-value="applicant?.gender ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Birth Place"
          :model-value="applicant?.birthplace ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Date of Birth"
          :model-value="formatDate(applicant?.dateOfBirth)"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Religion"
          :model-value="applicant?.religion ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Marital Status"
          :model-value="applicant?.maritalStatus ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Nationality"
          :model-value="applicant?.nationality ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Blood Type"
          :model-value="applicant?.bloodType ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Last Education"
          :model-value="applicant?.lastEducation ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Hire Date"
          :model-value="formatDate(applicant?.hireDate)"
          :disabled="true"
          column-class="is-4"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Identification & Tax" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="NIK (KTP)"
          :model-value="applicant?.nik ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Family Card No (KK)"
          :model-value="applicant?.familyCardNo ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="NPWP"
          :model-value="applicant?.npwp ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="BPJS Ketenagakerjaan"
          :model-value="applicant?.bpjsTenagaKerja ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="BPJS Kesehatan"
          :model-value="applicant?.bpjsKesehatan ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Passport No"
          :model-value="applicant?.passportNo ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="SIM A"
          :model-value="applicant?.simANo ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="SIM B"
          :model-value="applicant?.simBNo ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="SIM C"
          :model-value="applicant?.simCNo ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
      </div>
    </CollabsibleSection>

    <CollabsibleSection title="Contact & Emergency Contact" :default-open="true">
      <div class="columns is-multiline is-variable is-1">
        <CompactField
          label="Primary Email"
          :model-value="applicant?.primaryEmail ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Mobile Phone"
          :model-value="applicant?.mobilePhone ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Home Phone"
          :model-value="applicant?.homePhone ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Emergency Contact Name"
          :model-value="applicant?.emergencyContactName ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Emergency Contact Relationship"
          :model-value="applicant?.emergencyContactRelationship ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactField
          label="Emergency Contact Phone"
          :model-value="applicant?.emergencyContactPhone ?? '-'"
          :disabled="true"
          column-class="is-4"
        />
        <CompactTextArea
          label="Emergency Contact Address"
          :model-value="applicant?.emergencyContactAddress ?? '-'"
          :disabled="true"
          column-class="is-12"
        />
      </div>
    </CollabsibleSection>
  </div>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import CollabsibleSection from '../../employee-detail/CollabsibleSection.vue';
import type { ApplicantNotGenerated } from '../ApplicantNotGenerated';

defineProps<{
  applicant?: ApplicantNotGenerated;
}>();

const formatDate = (value?: string | null) => {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toISOString().slice(0, 10);
};
</script>
