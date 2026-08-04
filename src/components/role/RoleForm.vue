<template>
  <div class="columns is-multiline is-variable is-1">
    <CompactField
      label="Name"
      v-model="form.name"
      :disabled="!isEditMode"
      required
      column-class="is-12"
    />

    <div class="column is-12">
      <div class="compact-field">
        <label class="label compact-label">Permissions</label>

        <!-- Select All -->
        <!-- <div class="field mb-2">
          <label class="checkbox compact-checkbox">
            <input
              type="checkbox"
              v-model="selectAll"
              @change="toggleSelectAll"
              :disabled="!isEditMode"
            />
            <strong>Select All</strong>
          </label>
        </div> -->

        <div v-if="isLoading" class="has-text-grey compact-text">
          Loading permissions...
        </div>

        <div v-else class="permissions-container">
          <CollabsibleSection
            v-for="mod in permissionModules"
            :key="mod.module"
            :title="mod.module"
            :default-open="false"
            class="compact-collapsible-wrapper"
          >
            <div class="compact-box-inner">
              <!-- Select All Module -->
              <div class="field mb-2">
                <label class="checkbox compact-checkbox">
                  <input
                    type="checkbox"
                    :checked="isModuleSelected(mod)"
                    @change="toggleModule(mod)"
                    :disabled="!isEditMode"
                  />

                  <strong>Select All {{ mod.module }}</strong>
                </label>
              </div>

              <div
                v-for="menu in mod.menus"
                :key="menu.menu"
                class="compact-menu-wrapper"
              >
                <h5 class="compact-menu-title">
                  {{ menu.menu }}
                </h5>

                <div
                  class="field is-grouped is-grouped-multiline compact-checkbox-group"
                >
                  <div
                    class="control"
                    v-for="perm in menu.permissions"
                    :key="perm.id"
                  >
                    <label class="checkbox compact-checkbox">
                      <input
                        type="checkbox"
                        :value="perm.id"
                        v-model="form.permissionIds"
                        :disabled="!isEditMode"
                      />

                      {{ perm.name }}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </CollabsibleSection>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

import CompactField from '@/components/~global/CompactField.vue';
import CollabsibleSection from '../employee/employee-detail/CollabsibleSection.vue';

import { Role, ModuleApiResponse, ModuleData } from './role';
import { api } from '@/boot/axios';

const { form, isEditMode } = defineProps<{
  form: Role;
  isEditMode: boolean;
}>();

const permissionModules = ref<ModuleData[]>([]);
const isLoading = ref(false);

const getModulePermissionIds = (mod: ModuleData) => {
  return mod.menus.flatMap((menu) =>
    menu.permissions.map((permission) => permission.id)
  );
};

const isModuleSelected = (mod: ModuleData) => {
  const ids = getModulePermissionIds(mod);

  return ids.every((id) => form.permissionIds?.includes(id));
};

const toggleModule = (mod: ModuleData) => {
  const ids = getModulePermissionIds(mod);

  const selected = isModuleSelected(mod);

  if (selected) {
    form.permissionIds = form.permissionIds?.filter((id) => !ids.includes(id));
  } else {
    form.permissionIds = [...new Set([...(form.permissionIds ?? []), ...ids])];
  }
};

const fetchPermissions = async () => {
  isLoading.value = true;

  try {
    const result = (await api.get(
      '/api/hcadmin/permissions'
    )) as ModuleApiResponse;

    if (result.status === 'Success' && result.data) {
      permissionModules.value = result.data;
    }
  } catch (error) {
    console.error('Error fetching permissions:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchPermissions();
});
</script>

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 0.25rem;
}

.compact-text {
  font-size: 0.8rem;
}

.compact-collapsible-wrapper {
  margin-bottom: 0.4rem;
}

.compact-box-inner {
  padding: 0.4rem 0.65rem;
  background-color: #ffffff;
}

.compact-menu-wrapper {
  margin-bottom: 0.6rem;
  padding-left: 0.2rem;
}

.compact-menu-wrapper:last-child {
  margin-bottom: 0;
}

.compact-menu-title {
  font-size: 0.72rem;
  font-weight: 600;
  color: #4a4a4a;
  margin-bottom: 0.3rem;
  border-bottom: 1px dashed #ededed;
  padding-bottom: 0.15rem;
}

.compact-checkbox-group {
  margin-bottom: 0 !important;
}

.compact-checkbox {
  font-size: 0.8rem;
  margin-right: 1rem;
  user-select: none;
  display: flex;
  align-items: center;
}

.compact-checkbox input {
  margin-right: 0.3rem;
  margin-top: 0;
}
</style>
