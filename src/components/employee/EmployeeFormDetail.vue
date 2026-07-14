<template>
  <section>
    <div v-if="loading" class="has-text-centered py-6">
      <button class="button is-loading is-text is-large">Memuat data...</button>
    </div>

    <form v-else @submit.prevent="">
      <div class="box">
        <p class="title is-5 has-text-link border-bottom pb-2 mb-4">
          Informasi Pribadi
        </p>
        <div class="columns is-multiline">
          <div class="column is-6">
            <div class="field">
              <label class="label">Nama Lengkap & Gelar</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.fullNameTitle"
                  :disabled="!isEditMode"
                  required
                />
              </div>
            </div>
          </div>

          <div class="column is-6">
            <div class="field">
              <label class="label">Nama KTP</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.ktpName"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">Nama Depan</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.firstName"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">Nama Tengah</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.middleName"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">Nama Belakang</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.lastName"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Gender</label>
              <div class="control">
                <div
                  class="select is-fullwidth"
                  :class="{ 'is-disabled': !isEditMode }"
                >
                  <select v-model="form.gender" :disabled="!isEditMode">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Golongan Darah</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.bloodType"
                  :disabled="!isEditMode"
                  placeholder="e.g. O"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Tempat Lahir</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.birthPlace"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Tanggal Lahir</label>
              <div class="control">
                <input
                  class="input"
                  type="date"
                  v-model="form.birthDate"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Agama</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.religion"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Pendidikan Terakhir</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.lastEducation"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Status Pernikahan</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.maritalStatus"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Kewarganegaraan</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.nationality"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="box">
        <p class="title is-5 has-text-link border-bottom pb-2 mb-4">
          Informasi Kontak
        </p>
        <div class="columns is-multiline">
          <div class="column is-4">
            <div class="field">
              <label class="label">Email Pribadi</label>
              <div class="control">
                <input
                  class="input"
                  type="email"
                  v-model="form.email"
                  :disabled="!isEditMode"
                  required
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">Email Kantor</label>
              <div class="control">
                <input
                  class="input"
                  type="email"
                  v-model="form.officeMail"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">No. Telepon Rumah</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.phone"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">No. Handphone 1</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.mobilePhone1"
                  :disabled="!isEditMode"
                  required
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">No. Handphone 2</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.mobilePhone2"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">No. Handphone 3</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.mobilePhone3"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-3">
            <div class="field">
              <label class="label">Hire Date</label>
              <div class="control">
                <input
                  class="input"
                  type="date"
                  v-model="form.hireDate"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- KATEGORI 3: DOKUMEN & LEGALITAS -->
      <div class="box">
        <p class="title is-5 has-text-link border-bottom pb-2 mb-4">
          Dokumen & Legalitas
        </p>
        <div class="columns is-multiline">
          <div class="column is-4">
            <div class="field">
              <label class="label">No. Kartu Keluarga (KK)</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.familyCardNo"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">No. NPWP</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.npwpNo"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>

          <div class="column is-4">
            <div class="field">
              <label class="label">No. NIRC (BPJS/Ketenagakerjaan)</label>
              <div class="control">
                <input
                  class="input"
                  type="text"
                  v-model="form.nircNo"
                  :disabled="!isEditMode"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { Employee } from './Employee';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';

const route = useRoute();
const router = useRouter();

const employeeId = route.params.id as string;
const loading = ref(false);
const isEditMode = ref(false);

const form = reactive<Employee>({
  employeeId: '',
  name: '',
  applicantNo: '',
  birthPlace: '',
  bloodType: '',
  birthDate: null,
  familyCardNo: '',
  firstName: null,
  ktpName: '',
  fullNameTitle: '',
  gender: 'Male',
  hireDate: null,
  lastName: null,
  maritalStatus: '',
  marriedDate: null,
  marriedPlace: null,
  middleName: null,
  mobilePhone: '',
  mobilePhone1: '',
  mobilePhone2: null,
  mobilePhone3: null,
  nationality: '',
  npwpNo: null,
  npwpDate: null,
  nircDate: null,
  nircExpirationDate: null,
  nircNo: null,
  officeMail: null,
  email: '',
  phone: null,
  phoneExt: null,
  religion: '',
  needSync: false,
  lastEducation: '',
});

const formatDate = (timestamp: number | null) => {
  if (!timestamp) return '';
  return new Date(timestamp).toISOString().split('T')[0];
};

const fetchEmployeeDetail = async () => {
  loading.value = true;

  try {
    const employee = await api.get<DefaultResponse<Employee>>(
      `/api/hcadmin/employees/${employeeId}`
    );

    Object.assign(form, {
      ...employee.data,
      birthDate: formatDate(employee.data.birthDate),
      hiredDate: formatDate(employee.data.hireDate),
    });
  } catch (error) {
    console.error('Gagal memuat detail karyawan', error);
  } finally {
    loading.value = false;
  }
};

// const toggleEditOrSave = () => {
//   if (isEditMode.value) {
//     handleSave();
//   } else {
//     isEditMode.value = true;
//   }
// };

// const handleSave = async () => {
//   loading.value = true;
//   try {
//     // Jalankan aksi simpan ke API disini (PUT / POST)
//     // await api.put(`/api/hcadmin/employees/${employeeId}`, form);

//     console.log('Data berhasil disimpan:', form);
//     isEditMode.value = false;
//   } catch (error) {
//     console.error('Gagal menyimpan data', error);
//   } finally {
//     loading.value = false;
//   }
// };

// const goBack = () => {
//   router.push({ name: 'employee-list' });
// };

onMounted(() => {
  fetchEmployeeDetail();
});
</script>

<style scoped>
.border-bottom {
  border-bottom: 2px solid #f5f5f5;
}
.select.is-disabled select {
  background-color: #f5f5f5;
  color: #7a7a7a;
  cursor: not-allowed;
}
</style>
