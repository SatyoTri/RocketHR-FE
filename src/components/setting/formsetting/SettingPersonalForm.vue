<template>
  <template v-if="form.recordType === HASettingRecordType.SETTING_PERSONAL">
    <SingleSelect
      label="PIC HO PA Staff Section"
      v-model="form.picHoPaStaffSection"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC HO PA SPV Section"
      v-model="form.picHoPaSpvSection"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC HO PA Dept Head"
      v-model="form.picHoPaDeptHead"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC HO PA Div Head"
      v-model="form.picHoPaDivHead"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC HO PKWTT MT"
      v-model="form.picHoPkwttMt"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC PPP MT"
      v-model="form.picPppMt"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC BO PA Staff"
      v-model="form.picBoPaStaff"
      url="/api/hcadmin/job-titles"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC BO PA Staff Captive"
      v-model="form.picBoPaStaffCaptive"
      url="/api/hcadmin/job-titles"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC BO PA Section Head"
      v-model="form.picBoPaSectionHead"
      url="/api/hcadmin/job-titles"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC BO PA BM"
      v-model="form.picBoPaBm"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <div class="column is-12">
      <hr />
      <h2 class="subtitle is-6 has-text-weight-bold">PIC Surat Keputusan</h2>
    </div>

    <SingleSelect
      label="PIC SK Staff Section"
      v-model="form.picSkStaffSection"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC SK Dept Head"
      v-model="form.picSkDeptHead"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC SK Div Head"
      v-model="form.picSkDivHead"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC SK Staff Section 2"
      v-model="form.picSkStaffSection2"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC SK Dept Head 2"
      v-model="form.picSkDeptHead2"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC SK Div Head 2"
      v-model="form.picSkDivHead2"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Peringatan III"
      v-model="form.picSuratPeringatanIii"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Pengajuan"
      v-model="form.picSuratPengajuan"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Resign"
      v-model="form.picSuratResign"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Pengangkatan Karyawan"
      v-model="form.picSuratPengangkatanKaryawan"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Pengangkatan Karyawan 2"
      v-model="form.picSuratPengangkatanKaryawan2"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Promosi Grade 2"
      v-model="form.picSuratPromosiGrade2"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Rangkap Pegawai"
      v-model="form.picSuratRangkapPegawai"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <SingleSelect
      label="PIC Surat Rangkap Pegawai 2"
      v-model="form.picSuratRangkapPegawai2"
      url="/api/hcadmin/positions"
      label-key="name"
      value-key="id"
      column-class="is-6"
      :disabled="!isEditMode"
      :searchable="true"
    />

    <div class="column is-12">
      <hr />
      <h2 class="subtitle is-6 has-text-weight-bold">Text Mengingat SK</h2>
    </div>

    <CompactField
      v-for="i in 5"
      :key="`sk-${i}`"
      :label="`Text Mengingat SK ${i}`"
      v-model="form[getTextMengingatSkKey(i)]"
      type="textarea"
      :disabled="!isEditMode"
      column-class="is-12"
    />

    <CompactField
      label="Text Mengingat SK Promosi Golongan 1"
      v-model="form.textMengingatSkPromosiGolongan1"
      type="textarea"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      label="Text Mengingat SK Promosi Golongan 2"
      v-model="form.textMengingatSkPromosiGolongan2"
      type="textarea"
      :disabled="!isEditMode"
      column-class="is-6"
    />

    <CompactField
      v-for="i in 4"
      :key="`rangkap-${i}`"
      :label="`Text Mengingat SK Rangkap ${i}`"
      v-model="form[getTextMengingatSkRangkapKey(i)]"
      type="textarea"
      :disabled="!isEditMode"
      column-class="is-6"
    />
  </template>
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';

import { HASettingRecordType, type HASettingDTO } from '../setting';

defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
}>();

type TextMengingatSkKey =
  | 'textMengingatSk1'
  | 'textMengingatSk2'
  | 'textMengingatSk3'
  | 'textMengingatSk4'
  | 'textMengingatSk5';

const getTextMengingatSkKey = (i: number): TextMengingatSkKey =>
  `textMengingatSk${i}` as TextMengingatSkKey;

type TextMengingatSkRangkapKey =
  | 'textMengingatSkRangkap1'
  | 'textMengingatSkRangkap2'
  | 'textMengingatSkRangkap3'
  | 'textMengingatSkRangkap4';

const getTextMengingatSkRangkapKey = (i: number): TextMengingatSkRangkapKey =>
  `textMengingatSkRangkap${i}` as TextMengingatSkRangkapKey;
</script>
