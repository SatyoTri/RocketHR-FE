<template>
  <div>
    <div class="level mb-5">
      <div class="level-left">
        <BackButton></BackButton>
        <div>
          <h1 class="title is-4 mb-1">Create Education</h1>
        </div>
      </div>

      <div class="level-right">
        <div class="is-flex" style="gap: 5px">
          <Button
            color="info"
            size="small"
            icon-left="fas fa-save"
            :loading="saving"
            @click="handleSave"
          >
            Create
          </Button>
        </div>
      </div>
    </div>

    <EmployeeEducationForm
      :form="form"
      :is-edit-mode="true"
      :is-create-mode="true"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from '@/components/~global/Button.vue';
import BackButton from '@/components/~global/BackButton.vue';
import { type EducationDto } from '@/components/employee/education/education';
import { api } from '@/boot/axios';

import { useConfirmDialog } from '@/composables/useGlobalConfirmation';
import { useNotify } from '@/composables/notify';
import EmployeeEducationForm from '@/components/employee/education/EmployeeEducationForm.vue';

const route = useRoute();
const router = useRouter();

const saving = ref(false);

const { confirm } = useConfirmDialog();
const { notify } = useNotify();

const createEmptyForm = (): EducationDto => ({
  id: '',
  createdDate: '',
  modifiedDate: '',
  createdBy: '',
  modifiedBy: '',
  extId: '',
  uuid: '',
  employeeNo: 0,
  employeeId: route.params.id ? String(route.query.employeeId) : '',
  fullName: '',
  institutionName: '',
  educationType: '',
  faculty: '',
  major: '',
  country: '',
  stateOrProvince: '',
  city: '',
  startYear: '',
  startMonth: '',
  endYear: '',
  endMonth: '',
  gpaScale: '',
  gpa: '',
  skillAbility: '',
  specialization: '',
  certificationNo: '',
  certificateDate: '',
  desertationTitle: '',
  bdefault: 'false',
  syncDate: '',
});

const form = reactive<EducationDto>(createEmptyForm());

const handleSave = async () => {
  const isConfirmed = await confirm({
    title: 'Create Education',
    message: 'Are you sure you want to create this new education record?',
    confirmText: 'Yes, Create',
    type: 'is-success',
  });

  if (!isConfirmed) return;

  saving.value = true;
  try {
    await api.post('/api/hcadmin/educations', form);
    notify({ type: 'success', message: 'Data edukasi berhasil dibuat!' });

    if (form.employeeId) {
      router.push({
        name: 'employee-education',
        params: { id: form.employeeId },
      });
    } else {
      router.push({ name: 'employee-education' });
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Gagal menyimpan data edukasi. Periksa kembali input Anda.',
    });
    console.error('Gagal menyimpan data edukasi', error);
  } finally {
    saving.value = false;
  }
};
</script>
