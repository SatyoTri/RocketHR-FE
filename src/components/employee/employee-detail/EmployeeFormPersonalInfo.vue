<template>
  <CollabsibleSection
    title="Personal Information"
    description="Description"
    :default-open="true"
  >
    <div class="columns is-variable is-4">
      <div class="column is-4">
        <ProfilePhoto
          :src="photoProfileUrl"
          alt="Employee Profile Photo"
          :is-edit-mode="isEditMode"
          @edit-click="isUploadModalOpen = true"
        />
        <FileUploadModal
          :is-open="isUploadModalOpen"
          @close="isUploadModalOpen = false"
          @upload="handleFileUpload"
        />
        <ImageCropModal
          :is-open="isCropModalOpen"
          :image-url="tempImageUrl"
          @close="isCropModalOpen = false"
          @crop="handleCropSuccess"
        />
      </div>

      <div class="column is-8">
        <div class="columns is-multiline is-variable is-3">
          <SingleSelect
            label="Employee No"
            v-model="form.employmentId"
            url="/api/hcadmin/employments"
            label-key="name"
            value-key="id"
            placeholder="Type to search employment..."
            column-class="is-6"
            :searchable="true"
            :disabled="!isEditMode"
            :initial-label="form.employmentName"
            redirect-route-name="employment-detail"
          />

          <CompactField
            label="Full Name"
            v-model="form.name"
            :disabled="!isEditMode"
            column-class="is-6"
            :rules="[required]"
          />

          <CompactField
            label="Full Name with Title"
            v-model="form.fullNameTitle"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="Name on ID Card"
            v-model="form.ktpName"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="First Name"
            v-model="form.firstName"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="Middle Name"
            v-model="form.middleName"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="Last Name"
            v-model="form.lastName"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <Dropdown
            label="Gender"
            v-model="form.gender"
            :disabled="!isEditMode"
            column-class="is-6"
            :rules="[required]"
            :options="[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
            ]"
          />

          <Dropdown
            label="Blood Type"
            v-model="form.bloodType"
            :disabled="!isEditMode"
            placeholder="e.g. O"
            column-class="is-6"
            :options="bloodTypeOptions"
          />

          <CompactField
            label="Place of Birth"
            v-model="form.birthPlace"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <DatePicker
            label="Date of Birth"
            v-model="form.birthDate"
            :disabled="!isEditMode"
            column-class="is-6"
            :rules="[required]"
          />

          <CompactField
            label="Age"
            :model-value="calculatedAge"
            :disabled="true"
            column-class="is-6"
          />

          <Dropdown
            label="Religion"
            v-model="form.religion"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="religionOptions"
            :rules="[required]"
          />

          <Dropdown
            label="Highest Education"
            v-model="form.lastEducation"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="educationOptions"
            searchable
          />

          <Dropdown
            label="Marital Status"
            v-model="form.maritalStatus"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="maritalStatusOptions"
            :rules="[required]"
            :initial-label="form.maritalStatus"
          />

          <Dropdown
            label="Nationality"
            v-model="form.nationality"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="[
              { value: 'WNI', label: 'WNI' },
              { value: 'WNA', label: 'WNA' },
            ]"
            :rules="[required]"
          />

          <SingleSelect
            label="No. FKP"
            v-model="form.fkpRequestId"
            :disabled="!isEditMode"
            url="/api/hcadmin/fkp-requests"
            label-key="name"
            value-key="id"
            placeholder="Type to search fkp..."
            column-class="is-6"
            :searchable="false"
            :initial-label="form.fkpRequestName"
          />
        </div>
      </div>
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import useValidation from '@/composables/validation';
import DatePicker from '@/components/~global/DatePicker.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import ProfilePhoto from '@/components/~global/file-upload/ProfilePhoto.vue';
import FileUploadModal from '@/components/~global/file-upload/FileUploadModal.vue';
import ImageCropModal from '@/components/~global/file-upload/ImageCropModal.vue';
import { useStorage } from '@/composables/useStorage';
import { useNotify } from '@/composables/notify';
import Dropdown from '@/components/~global/Dropdown.vue';
import { BloodTypeEnum } from '../family/family.js';

const props = defineProps<{
  form: Employee;
  isEditMode: boolean;
}>();

const { required } = useValidation();
const { getStorageImage } = useStorage();
const { notify } = useNotify();
const emit = defineEmits<{
  (event: 'photo-selected', file: File): void;
}>();

const educationOptions = [
  {
    value: 'None',
    label: 'None',
  },
  {
    value: 'SD',
    label: 'SD',
  },
  {
    value: 'SMP',
    label: 'SMP',
  },
  {
    value: 'SMA',
    label: 'SMA',
  },
  {
    value: 'SMU',
    label: 'SMU',
  },
  {
    value: 'SMK',
    label: 'SMK',
  },
  {
    value: 'D1',
    label: 'D1',
  },
  {
    value: 'D2',
    label: 'D2',
  },
  {
    value: 'D3',
    label: 'D3',
  },
  {
    value: 'D4',
    label: 'D4',
  },
  {
    value: 'S1',
    label: 'S1',
  },
  {
    value: 'S2',
    label: 'S2',
  },
  {
    value: 'S3',
    label: 'S3',
  },
];

const maritalStatusOptions = [
  {
    label: 'Unmaried',
    value: 'Unmaried',
  },
  {
    label: 'Married',
    value: 'Married',
  },
  {
    label: 'Widower (Male)',
    value: 'Widower (Male)',
  },
  {
    label: 'Widow (Female)',
    value: 'Widow (Female)',
  },
];

const religionOptions = [
  {
    label: 'Buddha',
    value: 'Buddha',
  },
  {
    label: 'Katolik',
    value: 'Katolik',
  },
  {
    label: 'Hindu',
    value: 'Hindu',
  },
  {
    label: 'Islam',
    value: 'Islam',
  },
  {
    label: 'Khonghucu',
    value: 'Khonghucu',
  },
];

const bloodTypeOptions = Object.values(BloodTypeEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

const calculatedAge = computed({
  get() {
    if (!props.form.birthDate) return '';

    const today = new Date();
    const birthDateObj = new Date(props.form.birthDate);

    if (isNaN(birthDateObj.getTime())) return '';

    let age = today.getFullYear() - birthDateObj.getFullYear();
    const m = today.getMonth() - birthDateObj.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }

    return age;
  },
  set(value) {},
});

const isUploadModalOpen = ref(false);
const isCropModalOpen = ref(false);
const tempImageUrl = ref<string | undefined>(undefined);
const photoProfileUrl = ref<string | null>(null);

let photoRequestId = 0;
let storagePhotoUrl: string | null = null;

watch(
  () => [props.form.photoProfile, props.isEditMode] as const,
  async ([photoProfile]) => {
    const requestId = ++photoRequestId;

    if (storagePhotoUrl) {
      URL.revokeObjectURL(storagePhotoUrl);
      storagePhotoUrl = null;
    }

    if (!photoProfile) {
      photoProfileUrl.value = null;
      return;
    }

    if (/^(data:|blob:|https?:\/\/)/i.test(photoProfile)) {
      photoProfileUrl.value = photoProfile;
      return;
    }

    photoProfileUrl.value = null;
    const imageUrl = await getStorageImage(photoProfile);

    if (requestId !== photoRequestId) {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      return;
    }

    storagePhotoUrl = imageUrl;
    photoProfileUrl.value = imageUrl;
  },
  { immediate: true }
);

const handleFileUpload = (file: File) => {
  // 1. Buat temporary URL untuk di-crop, JANGAN set ke form dulu
  tempImageUrl.value = URL.createObjectURL(file);

  // 2. Buka modal crop (Modal upload otomatis tertutup dari dalam komponennya)
  isCropModalOpen.value = true;

  // (Opsional) Jika Anda butuh menyimpan file asli untuk disubmit ke API:
  // props.form.photoFile = file;
};

const handleCropSuccess = (finalCroppedUrl: string) => {
  const [metadata, encodedImage] = finalCroppedUrl.split(',');
  const contentType = metadata?.match(/^data:(.+);base64$/)?.[1];

  if (!contentType || !encodedImage) {
    notify({
      type: 'error',
      message: 'Unable to prepare the cropped profile photo.',
    });
    return;
  }

  try {
    const imageBytes = Uint8Array.from(atob(encodedImage), (character) =>
      character.charCodeAt(0)
    );
    const photoFile = new File([imageBytes], 'profile-photo.png', {
      type: contentType,
    });

    photoProfileUrl.value = finalCroppedUrl;
    emit('photo-selected', photoFile);
  } catch (error) {
    console.error('Failed to prepare cropped employee profile photo:', error);
    notify({
      type: 'error',
      message: 'Unable to prepare the cropped profile photo.',
    });
    return;
  }

  // 2. Tutup modal crop
  isCropModalOpen.value = false;

  // 3. Bersihkan memori URL sementara
  // tempImageUrl.value = undefined;
};

onBeforeUnmount(() => {
  photoRequestId++;

  if (storagePhotoUrl) {
    URL.revokeObjectURL(storagePhotoUrl);
  }
});
</script>
