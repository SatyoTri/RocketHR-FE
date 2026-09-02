<template>
  <div class="column is-12">
    <hr />
    <h2 class="subtitle is-6 has-text-weight-bold">Integrasi Mobile API</h2>
  </div>

  <CompactField
    label="Username"
    v-model="form.username"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="Password"
    v-model="form.password"
    type="password"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CompactField
    label="API Link"
    v-model="form.apiLink"
    :disabled="!isEditMode"
    column-class="is-12"
  />

  <CompactField
    label="Last NIP Integration"
    v-model="form.lastNipIntegration"
    :disabled="!isEditMode"
    column-class="is-6"
  />

  <CheckBox
    label="Has Next Integration MTDD"
    v-model="form.hasNextIntegrationMtdd"
    column-class="is-6"
    :disabled="!isEditMode"
  />
</template>

<script setup lang="ts">
import CompactField from '@/components/~global/CompactField.vue';
import CheckBox from '@/components/~global/CheckBox.vue';

import type { HASettingDTO } from '../setting';

defineProps<{
  form: HASettingDTO;
  isEditMode: boolean;
}>();
</script>
