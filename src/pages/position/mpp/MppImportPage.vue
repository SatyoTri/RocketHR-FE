<template>
  <DataImportWorkspace
    module-name="MPP_MASTER"
    title="MPP Master Import"
    subtitle="Upload an MPP spreadsheet and monitor each row."
    info-title="Apa yang akan kamu import?"
    info-description="Modul ini digunakan untuk memperbarui atau menambahkan rencana kebutuhan tenaga kerja (MPP Master) mencakup nama MPP, code Position Group, code PIC Position, lokasi cabang perusahaan (Company Office), tipe pengajuan (HO/BO), serta Start Date dan End Date."
    upload-title="Unggah File MPP ke Staging Area"
    confirm-dialog-title="Confirm & Import MPP Master"
    confirm-dialog-message="Seluruh baris staging telah valid. Lanjutkan untuk menyimpan data MPP Master ini ke database?"
    template-file-prefix="Template_Import_MPP_MASTER"
    :columns="mppImportColumns"
    :column-order="mppColumnOrder"
  />
</template>

<script setup lang="ts">
import {
  DataImportWorkspace,
  type ImportColumnConfig,
} from '@/components/~global/import';
import { MppType } from '@/components/position/mpp/mpp';

const mppTypeOptions = [
  { label: MppType.HO, value: MppType.HO },
  { label: MppType.BO, value: MppType.BO },
];

const mppColumnOrder = [
  'MPP ID',
  'ID',
  'MPP Group Name',
  'MPP Name',
  'name',
  'mppName',
  'Position Group Code',
  'Position Group',
  'positionGroupCode',
  'positionGroup',
  'PIC Position Code',
  'PIC Position',
  'picPositionCode',
  'picPosition',
  'Company Office',
  'companyOffice',
  'companyOfficeName',
  'Type (HO/BO)',
  'Type',
  'type',
  'Start Date',
  'startDate',
  'End Date',
  'endDate',
];

const mppImportColumns: Record<string, ImportColumnConfig> = {
  'MPP ID': { label: 'MPP ID', width: '160px' },
  ID: { label: 'MPP ID', width: '160px' },
  'MPP Group Name': { label: 'MPP Group Name', width: '210px' },
  'MPP Name': { label: 'MPP Group Name', width: '210px' },
  name: { label: 'MPP Group Name', width: '210px' },
  mppName: { label: 'MPP Group Name', width: '210px' },
  'Position Group Code': { label: 'Position Group Code', width: '180px' },
  'Position Group': { label: 'Position Group Code', width: '180px' },
  positionGroupCode: { label: 'Position Group Code', width: '180px' },
  positionGroup: { label: 'Position Group Code', width: '180px' },
  'PIC Position Code': { label: 'PIC Position Code', width: '170px' },
  'PIC Position': { label: 'PIC Position Code', width: '170px' },
  picPositionCode: { label: 'PIC Position Code', width: '170px' },
  picPosition: { label: 'PIC Position Code', width: '170px' },
  'Company Office': { label: 'Company Office', width: '170px' },
  companyOffice: { label: 'Company Office', width: '170px' },
  companyOfficeName: { label: 'Company Office', width: '170px' },
  'Type (HO/BO)': {
    label: 'Type (HO/BO)',
    width: '120px',
    type: 'select',
    options: mppTypeOptions,
  },
  Type: {
    label: 'Type (HO/BO)',
    width: '120px',
    type: 'select',
    options: mppTypeOptions,
  },
  type: {
    label: 'Type (HO/BO)',
    width: '120px',
    type: 'select',
    options: mppTypeOptions,
  },
  'Start Date': { label: 'Start Date', width: '130px', type: 'date' },
  startDate: { label: 'Start Date', width: '130px', type: 'date' },
  'End Date': { label: 'End Date', width: '130px', type: 'date' },
  endDate: { label: 'End Date', width: '130px', type: 'date' },
};
</script>
