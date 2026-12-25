<template>
  <CollabsibleSection
    title="Employee Information"
    description="Description"
    :default-open="true"
  >
    <div class="columns is-variable is-4">
      <div class="column is-4">
        <ProfilePhoto
          :src="photoProfileUrl"
          alt="Employee Profile Photo"
          @edit-click="isUploadModalOpen = true"
        />
        <FileUploadModal
          :is-open="isUploadModalOpen"
          title="Upload Profile Photo"
          subtitle="Select a profile photo to upload."
          accept="image/png, image/jpeg, image/jpg"
          hint="JPG or PNG (max 1MB)"
          :max-size-mb="MAX_EMPLOYEE_PHOTO_SIZE_MB"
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
            :disabled="true"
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

          <CompactField
            label="Initial Name"
            v-model="form.initialName"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="Nickname"
            v-model="form.nickname"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="Salutation"
            v-model="form.salutation"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <CompactField
            label="Applicant No"
            v-model="form.applicantNo"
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
              { value: 'Male', label: 'Male' },
              { value: 'Female', label: 'Female' },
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

          <Dropdown
            label="Last Education"
            v-model="form.lastEducation"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="educationOptions"
            searchable
          />

          <Dropdown
            label="Education Title"
            v-model="form.educationTitle"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="educationOptions"
            searchable
          />

          <Dropdown
            label="Education Title 2"
            v-model="form.educationTitle2"
            :disabled="!isEditMode"
            column-class="is-6"
            :options="educationOptions"
            searchable
          />

          <CompactField
            label="Perform Value"
            v-model="form.performValue"
            :disabled="!isEditMode"
            column-class="is-6"
          />

          <SingleSelect
            label="No. FKP"
            v-model="form.fkpRequestId"
            :disabled="!isEditMode"
            url="/api/hcadmin/fkp-headers"
            label-key="requestNo"
            value-key="id"
            placeholder="Type to search fkp..."
            column-class="is-6"
            :searchable="true"
            :initial-label="form.fkpRequestName"
          />
        </div>
      </div>
    </div>
  </CollabsibleSection>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from './CollabsibleSection.vue';
import { Employee } from '../Employee';
import useValidation from '@/composables/validation';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import ProfilePhoto from '@/components/~global/file-upload/ProfilePhoto.vue';
import FileUploadModal from '@/components/~global/file-upload/FileUploadModal.vue';
import ImageCropModal from '@/components/~global/file-upload/ImageCropModal.vue';
import { useStorage } from '@/composables/useStorage';
import { useNotify } from '@/composables/notify';
import Dropdown from '@/components/~global/Dropdown.vue';
import { BloodTypeEnum } from '../family/family.js';
import {
  MAX_EMPLOYEE_PHOTO_SIZE_BYTES,
  MAX_EMPLOYEE_PHOTO_SIZE_MB,
  uploadEmployeePhoto,
} from '../uploadEmployeePhoto';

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

const bloodTypeOptions = Object.values(BloodTypeEnum).map((item) => ({
  value: item,
  label: String(item).replace(/_/g, ' '),
}));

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
  if (file.size > MAX_EMPLOYEE_PHOTO_SIZE_BYTES) {
    notify({
      type: 'error',
      message: `Photo profile size exceeds the maximum limit of ${MAX_EMPLOYEE_PHOTO_SIZE_MB}MB.`,
    });
    return;
  }

  // 1. Buat temporary URL untuk di-crop, JANGAN set ke form dulu
  tempImageUrl.value = URL.createObjectURL(file);

  // 2. Buka modal crop (Modal upload otomatis tertutup dari dalam komponennya)
  isCropModalOpen.value = true;

  // (Opsional) Jika Anda butuh menyimpan file asli untuk disubmit ke API:
  // props.form.photoFile = file;
};

const handleCropSuccess = async (finalCroppedUrl: string) => {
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
    const ext = contentType === 'image/jpeg' ? 'jpg' : 'png';
    const photoFile = new File([imageBytes], `profile-photo.${ext}`, {
      type: contentType,
    });

    if (photoFile.size > MAX_EMPLOYEE_PHOTO_SIZE_BYTES) {
      notify({
        type: 'error',
        message: `Photo profile size exceeds the maximum limit of ${MAX_EMPLOYEE_PHOTO_SIZE_MB}MB.`,
      });
      return;
    }

    if (props.form.id || props.form.employeeId) {
      const targetId = (props.form.id || props.form.employeeId) as string;

      const updatedEmployee = await uploadEmployeePhoto(targetId, photoFile);

      props.form.photoProfile = updatedEmployee.photoProfile;

      notify({
        type: 'success',
        message: 'Profile photo updated successfully!',
      });
    } else {
      photoProfileUrl.value = finalCroppedUrl;
      emit('photo-selected', photoFile);
    }
  } catch (error) {
    console.error('Failed to upload employee profile photo:', error);
    const errorMessage =
      (error as { message?: string })?.message ||
      'Failed to upload profile photo. Please try again.';
    notify({
      type: 'error',
      message: errorMessage,
    });
  } finally {
    // Tutup modal crop & kurangi memory leak
    isCropModalOpen.value = false;
  }
};

onBeforeUnmount(() => {
  photoRequestId++;

  if (storagePhotoUrl) {
    URL.revokeObjectURL(storagePhotoUrl);
  }
});
</script>
