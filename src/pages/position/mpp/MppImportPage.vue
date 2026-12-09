<template>
  <DataImportWorkspace
    module-name="MPP_MASTER"
    title="MPP Master Import"
    subtitle="Upload an MPP spreadsheet and monitor each row."
    info-title="Apa yang akan kamu import?"
    info-description="Modul ini digunakan untuk memperbarui atau menambahkan rencana kebutuhan tenaga kerja (MPP Master) mencakup judul kebutuhan MPP, grup posisi, jabatan PIC, lokasi cabang perusahaan, tipe pengajuan, dan tanggal berlaku."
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

const mppColumnOrder = [
  'name',
  'mppName',
  'positionGroup',
  'positionGroupCode',
  'positionGroupName',
  'picPosition',
  'picPositionCode',
  'picPositionName',
  'companyOffice',
  'companyOfficeCode',
  'companyOfficeName',
  'type',
  'startDate',
  'endDate',
];

const mppImportColumns: Record<string, ImportColumnConfig> = {
  name: { label: 'MPP Name', width: '210px' },
  mppName: { label: 'MPP Name', width: '210px' },
  positionGroup: { label: 'Position Group', width: '160px' },
  positionGroupCode: { label: 'Position Group', width: '160px' },
  positionGroupName: { label: 'Position Group', width: '160px' },
  picPosition: { label: 'PIC Position', width: '150px' },
  picPositionCode: { label: 'PIC Position', width: '150px' },
  picPositionName: { label: 'PIC Position', width: '150px' },
  companyOffice: { label: 'Company Office', width: '160px' },
  companyOfficeCode: { label: 'Company Office', width: '160px' },
  companyOfficeName: { label: 'Company Office', width: '160px' },
  type: {
    label: 'Type',
    width: '100px',
    type: 'select',
    options: [
      { label: MppType.HO, value: MppType.HO },
      { label: MppType.BO, value: MppType.BO },
    ],
  },
  startDate: { label: 'Start Date', width: '130px', type: 'date' },
  endDate: { label: 'End Date', width: '130px', type: 'date' },
};
</script>
