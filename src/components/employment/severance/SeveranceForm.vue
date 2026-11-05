<template>
  <AppForm id="severance-form" @submit="$emit('submit')">
    <div class="columns is-multiline is-variable is-1">
      <CompactField
        v-if="!isCreateMode"
        label="Name"
        v-model="form.name"
        :disabled="true"
        column-class="is-12"
      />

      <SingleSelect
        label="Employment"
        v-model="form.employmentId"
        url="/api/hcadmin/employments"
        label-key="name"
        value-key="id"
        placeholder="Type to search employment..."
        column-class="is-12"
        :searchable="true"
        :disabled="!isEditMode || isEmploymentLocked"
        :initial-label="form.employment?.name"
        redirect-route-name="employment-detail"
      />

      <CompactField
        label="Iuran DPLK"
        v-model="form.iuranDplk"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Pinjaman Karyawan"
        v-model="form.pinjamanKaryawan"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Pelunasan Handphone"
        v-model="form.pelunasanHandphone"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Pelunasan MAP"
        v-model="form.pelunasanMap"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Pelunasan CAP"
        v-model="form.pelunasanCap"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Lunas MOP"
        v-model="form.lunasMop"
        :disabled="!isEditMode"
        column-class="is-6"
        numeric-only
        :decimal-places="0"
      />

      <CompactField
        label="Number Agreement MAP"
        v-model="form.numberAgreementMap"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Number Agreement MOP"
        v-model="form.numberAgreementMop"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="Number Agreement CAP"
        v-model="form.numberAgreementCap"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="PIC 1"
        v-model="form.pic1"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="PIC 2"
        v-model="form.pic2"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactField
        label="PIC 3"
        v-model="form.pic3"
        :disabled="!isEditMode"
        column-class="is-4"
      />

      <CompactTextArea
        label="Keterangan"
        v-model="form.keterangan"
        :disabled="!isEditMode"
        column-class="is-12"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Created By"
        :name="form.createdBy"
        :date="form.createdDate"
        column-class="is-6"
      />

      <SystemInfo
        v-if="!isEditMode"
        label="Modified By"
        :name="form.modifiedBy"
        :date="form.modifiedDate"
        column-class="is-6"
      />
    </div>
  </AppForm>
  <HistoryTable
    v-if="!isEditMode && form.id"
    type="employment"
    label="Severance History"
    :entity-id="form.id"
    :show-divider="true"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import AppForm from '@/components/~global/AppForm.vue';
import useValidation from '@/composables/validation';
import SystemInfo from '@/components/~global/SystemInfo.vue';
import type { Severance } from './severance';
import CompactTextArea from '@/components/~global/CompactTextArea.vue';
import HistoryTable from '@/components/history/HistoryTable.vue';

defineProps<{
  form: Severance;
  isEditMode: boolean;
  isCreateMode: boolean;
  isEmploymentLocked?: boolean;
}>();

defineEmits(['submit']);

const { required } = useValidation();
</script>
