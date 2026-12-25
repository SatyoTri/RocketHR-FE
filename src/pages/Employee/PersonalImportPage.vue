<template>
  <DataImportWorkspace
    module-name="PERSONAL_COMPLETE"
    title="Bulk Update Personal"
    subtitle="Lengkapi atau perbarui biodata Personal karyawan yang sudah terdaftar beserta Address, Education, Work Experience, Family, Training, dan Certification secara massal. Untuk migrasi karyawan baru lengkap (Employment, Assignment, Bank & ESS), gunakan menu Bulk Onboarding."
    info-title="Cara kerja Bulk Update Personal (Mode UPDATE)"
    info-description="Template mode UPDATE mencocokkan karyawan existing menggunakan Employee ID, NIK (nircNo), atau Email, lalu memperbarui kolom biodata yang diisi sekaligus menambahkan/memperbarui relasi Address, Education, Work Experience, Family, Training, dan Certification. Anda dapat memasukkan beberapa baris untuk karyawan yang sama guna menambah riwayat Pendidikan, Keluarga, atau Sertifikasi."
    upload-title="Unggah File Bulk Update Personal ke Staging Area"
    confirm-dialog-title="Konfirmasi Bulk Update Personal"
    confirm-dialog-message="Seluruh baris staging telah valid. Lanjutkan untuk memperbarui data Personal dan relasinya ke database?"
    template-file-prefix="Template_Bulk_Update_PERSONAL"
    default-mode="UPDATE"
    :columns="personalImportColumns"
    :column-order="personalColumnOrder"
  />
</template>

<script setup lang="ts">
import {
  DataImportWorkspace,
  type ImportColumnConfig,
} from '@/components/~global/import';

const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];

const nationalityOptions = [
  { label: 'WNI', value: 'WNI' },
  { label: 'WNA', value: 'WNA' },
];

const personalColumnOrder = [
  'employeeId',
  'fullName',
  'nickname',
  'gender',
  'birthPlace',
  'birthDate',
  'religion',
  'nationality',
  'maritalStatus',
  'bloodType',
  'email',
  'officeMail',
  'mobilePhone',
  'nircNo',
  'npwpNo',
  'familyCardNo',
  'bpjsKesehatanNo',
  'bpjsTkNo',
  'lastEducation',
  'emergencyContactName',
  'emergencyContactRelationship',
  'emergencyContactPhone',
  'emergencyContactAddress',
  'addressType',
  'addressPrimaryFlag',
  'addressStayStatus',
  'address',
  'addressCountry',
  'addressProvince',
  'addressCity',
  'addressDistrict',
  'addressSubDistrict',
  'addressRt',
  'addressRw',
  'addressZipCode',
  'educationInstitution',
  'educationType',
  'educationFaculty',
  'educationMajor',
  'educationCountry',
  'educationProvince',
  'educationCity',
  'educationStartYear',
  'educationEndYear',
  'educationGpa',
  'educationGpaScale',
  'workCompanyName',
  'workJobTitle',
  'workStartYear',
  'workEndYear',
  'workLastSalary',
  'workResignationReason',
  'workJobDescription',
  'familyName',
  'familyRelationship',
  'familyGender',
  'familyBirthPlace',
  'familyBirthDate',
  'familyNationality',
  'familyMaritalStatus',
  'familyNik',
  'familyPhone',
  'trainingCourse',
  'trainingInstitution',
  'trainingStartDate',
  'trainingEndDate',
  'certificationName',
  'certificationNo',
  'certificationType',
  'certificationDate',
  'certificationExpiredDate',
  'certificationPrinciple',
];

const personalImportColumns: Record<string, ImportColumnConfig> = {
  employeeId: { label: 'Employee ID', width: '160px' },
  fullName: { label: 'Full Name *', width: '200px' },
  nickname: { label: 'Nickname', width: '130px' },
  gender: {
    label: 'Gender *',
    width: '120px',
    type: 'select',
    options: genderOptions,
  },
  birthPlace: { label: 'Birth Place', width: '140px' },
  birthDate: { label: 'Birth Date', width: '130px', type: 'date' },
  religion: { label: 'Religion', width: '120px' },
  nationality: {
    label: 'Nationality',
    width: '115px',
    type: 'select',
    options: nationalityOptions,
  },
  maritalStatus: { label: 'Marital Status', width: '135px' },
  bloodType: { label: 'Blood Type', width: '100px' },
  email: { label: 'Email', width: '200px' },
  officeMail: { label: 'Office Email', width: '200px' },
  mobilePhone: { label: 'Mobile Phone', width: '150px' },
  nircNo: { label: 'KTP / NIK', width: '170px' },
  npwpNo: { label: 'NPWP', width: '170px' },
  familyCardNo: { label: 'No. KK', width: '170px' },
  bpjsKesehatanNo: { label: 'BPJS Kesehatan', width: '160px' },
  bpjsTkNo: { label: 'BPJS TK', width: '160px' },
  lastEducation: { label: 'Last Education', width: '130px' },
  emergencyContactName: { label: 'Emergency Name', width: '160px' },
  emergencyContactRelationship: { label: 'Emergency Relation', width: '140px' },
  emergencyContactPhone: { label: 'Emergency Phone', width: '150px' },
  emergencyContactAddress: { label: 'Emergency Address', width: '220px' },

  addressType: { label: 'Addr. Type', width: '130px' },
  addressPrimaryFlag: { label: 'Addr. Primary', width: '115px' },
  addressStayStatus: { label: 'Addr. Stay Status', width: '140px' },
  address: { label: 'Address', width: '240px' },
  addressCountry: { label: 'Addr. Country', width: '130px' },
  addressProvince: { label: 'Addr. Province', width: '150px' },
  addressCity: { label: 'Addr. City', width: '150px' },
  addressDistrict: { label: 'Addr. District', width: '150px' },
  addressSubDistrict: { label: 'Addr. SubDistrict', width: '150px' },
  addressRt: { label: 'RT', width: '80px' },
  addressRw: { label: 'RW', width: '80px' },
  addressZipCode: { label: 'Zip Code', width: '110px' },

  educationInstitution: { label: 'Edu. Institution', width: '190px' },
  educationType: { label: 'Edu. Type', width: '110px' },
  educationFaculty: { label: 'Edu. Faculty', width: '150px' },
  educationMajor: { label: 'Edu. Major', width: '160px' },
  educationCountry: { label: 'Edu. Country', width: '130px' },
  educationProvince: { label: 'Edu. Province', width: '140px' },
  educationCity: { label: 'Edu. City', width: '140px' },
  educationStartYear: { label: 'Edu. Start Yr', width: '110px' },
  educationEndYear: { label: 'Edu. End Yr', width: '110px' },
  educationGpa: { label: 'GPA', width: '90px' },
  educationGpaScale: { label: 'GPA Scale', width: '100px' },

  workCompanyName: { label: 'Work Company', width: '180px' },
  workJobTitle: { label: 'Work Job Title', width: '160px' },
  workStartYear: { label: 'Work Start Yr', width: '115px' },
  workEndYear: { label: 'Work End Yr', width: '115px' },
  workLastSalary: { label: 'Work Last Salary', width: '140px' },
  workResignationReason: { label: 'Resign Reason', width: '180px' },
  workJobDescription: { label: 'Job Description', width: '220px' },

  familyName: { label: 'Family Name', width: '170px' },
  familyRelationship: { label: 'Family Relation', width: '135px' },
  familyGender: {
    label: 'Family Gender',
    width: '125px',
    type: 'select',
    options: genderOptions,
  },
  familyBirthPlace: { label: 'Family Birth Place', width: '145px' },
  familyBirthDate: { label: 'Family Birth Date', width: '140px', type: 'date' },
  familyNationality: {
    label: 'Family Nationality',
    width: '135px',
    type: 'select',
    options: nationalityOptions,
  },
  familyMaritalStatus: { label: 'Family Marital', width: '130px' },
  familyNik: { label: 'Family NIK', width: '165px' },
  familyPhone: { label: 'Family Phone', width: '145px' },

  trainingCourse: { label: 'Training Course', width: '190px' },
  trainingInstitution: { label: 'Training Organizer', width: '170px' },
  trainingStartDate: { label: 'Training Start', width: '130px', type: 'date' },
  trainingEndDate: { label: 'Training End', width: '130px', type: 'date' },

  certificationName: { label: 'Cert. Name', width: '180px' },
  certificationNo: { label: 'Cert. No', width: '150px' },
  certificationType: { label: 'Cert. Type', width: '130px' },
  certificationDate: { label: 'Cert. Date', width: '130px', type: 'date' },
  certificationExpiredDate: { label: 'Cert. Expired', width: '130px', type: 'date' },
  certificationPrinciple: { label: 'Cert. Issuer', width: '160px' },
};
</script>
