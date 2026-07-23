<!-- <template>
  <div class="box is-max-desktop mx-auto">
    <section class="section">
      <div class="level">
        <div class="level-left">
          <div class="title is-5">Edit Profile</div>
        </div>
        <div class="level-right">
          <button class="button is-light" @click="goBack">Close</button>
        </div>
      </div>

      <hr />

      <div class="has-text-centered mb-5">
        <figure class="image is-128x128 is-inline-block">
          <img v-if="form.profileImageUrl" :src="form.profileImageUrl" class="is-rounded" />
          <div v-else class="has-text-grey-light is-size-1">👤</div>
        </figure>

        <div class="mt-3">
          <button class="button is-primary" :class="{ 'is-loading': loadingUpload }" @click="handleChangeProfilePicture">Change Profile Picture</button>
        </div>

        <input ref="qfile" type="file" class="is-hidden" accept="image/*" @change="onFileChange" />
      </div>

      <div class="columns is-multiline">
        <div class="column is-6">
          <div class="field">
            <label class="label">Employee Number</label>
            <div class="control">
              <input class="input" v-model="form.employeeNumber" disabled />
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Email</label>
            <div class="control">
              <input class="input" type="email" v-model="form.email" disabled />
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Full Name</label>
            <div class="control">
              <input class="input" v-model="form.fullName" />
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Phone Number</label>
            <div class="control">
              <input class="input" v-model="form.phone" />
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Department</label>
            <div class="control">
              <input class="input" v-model="form.department" />
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Position</label>
            <div class="control">
              <input class="input" v-model="form.position" />
            </div>
          </div>
        </div>

        <div class="column is-12">
          <div class="field">
            <label class="label">Address</label>
            <div class="control">
              <textarea class="textarea" v-model="form.address"></textarea>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Birth Date</label>
            <div class="control">
              <input class="input" type="date" v-model="form.birthDate" />
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Join Date</label>
            <div class="control">
              <input class="input" type="date" v-model="form.joinDate" disabled />
            </div>
          </div>
        </div>
      </div>

      <div class="field mt-5">
        <div class="control">
          <button class="button is-primary is-fullwidth" @click="handleSave">Save Changes</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useNotify } from '@/composables/notify';

import { api } from '@/boot/axios';
import { useUserStore } from '@/stores/user/user-store';

import type { UserDto } from '@/stores/user/user';
import type { DefaultResponse } from '@/types/response';

const router = useRouter();
const { notify } = useNotify();
const userStore = useUserStore();

const qfile = ref<any | null>(null);

const profilePicture = ref<File | null>(null);
const loadingUpload = ref(false);

const form = reactive({
  employeeNumber: '',
  email: '',
  fullName: '',
  phone: '',
  department: '',
  position: '',
  address: '',
  birthDate: '',
  joinDate: '',
  profileImageUrl: '',
});

watch(
  () => userStore.getUser,
  (u) => {
    if (u) {
      form.employeeNumber = u.employeeNumber || '';
      form.email = u.email || '';
      form.fullName = u.fullName || '';
      form.phone = u.phone || '';
      form.department = u.department || '';
      form.position = u.position || '';
      form.address = u.address || '';

      form.birthDate = u.birthDate
          ? u.birthDate.split('T')[0]
          : '';

      form.joinDate = u.joinDate
          ? u.joinDate.split('T')[0]
          : '';
      

      form.profileImageUrl = u.profileImageUrl || '';
    }
  },
  { immediate: true }
);

const goBack = () => {
  router.back();
};

const handleChangeProfilePicture = () => {
  qfile.value?.click();
};

const onFileChange = async (e: Event) => {
  const input = e.target as HTMLInputElement;
  const file = input.files && input.files[0] ? input.files[0] : null;
  await handleUpdatePicture(file);
};

const handleUpdatePicture = async (file: File | null) => {
  if (!file) return;

  loadingUpload.value = true;

  try {
    const formData = new FormData();
    formData.append('profile_image', file);

    const response = await api.post<DefaultResponse<UserDto>>(
      '/api/profile/',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    form.profileImageUrl =
      window.location.origin +
      '/api-storage?path=' +
      response.data.profileImageUrl;

    notify({ type: 'positive', message: 'Profile picture updated' });

  } catch (error) {
    console.error(error);

    notify({ type: 'negative', message: 'Failed to upload profile picture' });
  } finally {
    loadingUpload.value = false;
  }
};

const handleSave = async () => {
  try {
    const response = await api.put<DefaultResponse<UserDto>>(
      '/api/profile/',
      {
        fullName: form.fullName,
        phone: form.phone,
        department: form.department,
        position: form.position,
        address: form.address,

        birthDate: form.birthDate
          ? new Date(form.birthDate).toISOString()
          : null,

        joinDate: form.joinDate
          ? new Date(form.joinDate).toISOString()
          : null,
      }
    );

    userStore.setUserProfile(response.data);

    notify({ type: 'positive', message: 'Profile updated successfully' });

  } catch (error) {
    console.error(error);

    notify({ type: 'negative', message: 'Failed to update profile' });
  }
};
</script> -->
