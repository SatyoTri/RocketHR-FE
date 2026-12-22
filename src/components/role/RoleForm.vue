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
        <div
          class="is-flex is-justify-content-space-between is-align-items-center is-flex-wrap-wrap mb-2"
        >
          <label class="label compact-label mb-0">
            Permissions (4-Layer RBAC)
            <span class="tag is-info is-light is-small ml-2">
              {{ selectedCount }} / {{ totalPermissionCount }} dipilih
            </span>
          </label>

          <div class="is-flex is-align-items-center" style="gap: 0.5rem">
            <input
              v-model="searchQuery"
              type="text"
              class="input is-small"
              placeholder="Cari permission / kode (mis. read_sensitive)..."
              style="min-width: 240px"
            />
            <label
              v-if="isEditMode && totalPermissionCount > 0"
              class="checkbox compact-checkbox mb-0"
            >
              <input
                type="checkbox"
                :checked="isAllSelected"
                @change="toggleSelectAll"
              />
              <strong>Select All</strong>
            </label>
          </div>
        </div>

        <div v-if="isLoading" class="has-text-grey compact-text">
          Loading permissions...
        </div>

        <div
          v-else-if="filteredModules.length === 0"
          class="has-text-grey compact-text py-3"
        >
          Tidak ada permission yang cocok dengan pencarian "{{ searchQuery }}".
        </div>

        <div v-else class="permissions-container">
          <CollabsibleSection
            v-for="mod in filteredModules"
            :key="mod.module"
            :title="`${mod.module} (${countSelectedInModule(mod)}/${getModulePermissionIds(mod).length})`"
            :default-open="Boolean(searchQuery)"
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
                    <label
                      class="checkbox compact-checkbox perm-pill"
                      :class="{ 'is-sensitive': isSensitivePermission(perm.code) }"
                    >
                      <input
                        type="checkbox"
                        :value="perm.id"
                        v-model="form.permissionIds"
                        :disabled="!isEditMode"
                      />
                      <span class="perm-text">
                        <span>{{ perm.name }}</span>
                        <span
                          v-if="isSensitivePermission(perm.code)"
                          class="tag is-danger is-light is-small ml-1"
                          style="height: 1.25em; font-size: 0.65rem"
                        >
                          Sensitive
                        </span>
                        <code class="perm-code">{{ perm.code }}</code>
                      </span>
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
import { computed, onMounted, ref } from 'vue';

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
const searchQuery = ref('');

const allPermissionIds = computed(() =>
  permissionModules.value.flatMap((mod) => getModulePermissionIds(mod))
);

const totalPermissionCount = computed(() => allPermissionIds.value.length);

const selectedCount = computed(() => {
  const selected = new Set(form.permissionIds ?? []);
  return allPermissionIds.value.filter((id) => selected.has(id)).length;
});

const isAllSelected = computed(
  () =>
    totalPermissionCount.value > 0 &&
    selectedCount.value === totalPermissionCount.value
);

const filteredModules = computed<ModuleData[]>(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return permissionModules.value;

  return permissionModules.value
    .map((mod) => {
      const modMatch = mod.module.toLowerCase().includes(q);
      const menus = mod.menus
        .map((menu) => {
          const menuMatch = menu.menu.toLowerCase().includes(q);
          const perms =
            modMatch || menuMatch
              ? menu.permissions
              : menu.permissions.filter(
                  (p) =>
                    p.name?.toLowerCase().includes(q) ||
                    p.code?.toLowerCase().includes(q)
                );
          return { ...menu, permissions: perms };
        })
        .filter((m) => m.permissions.length > 0);
      return { ...mod, menus };
    })
    .filter((m) => m.menus.length > 0);
});

const isSensitivePermission = (code?: string) => {
  return Boolean(code && code.toLowerCase().includes('read_sensitive'));
};

const getModulePermissionIds = (mod: ModuleData) => {
  return mod.menus.flatMap((menu) =>
    menu.permissions.map((permission) => permission.id)
  );
};

const countSelectedInModule = (mod: ModuleData) => {
  const ids = getModulePermissionIds(mod);
  return ids.filter((id) => form.permissionIds?.includes(id)).length;
};

const isModuleSelected = (mod: ModuleData) => {
  const ids = getModulePermissionIds(mod);
  return ids.length > 0 && ids.every((id) => form.permissionIds?.includes(id));
};

const toggleSelectAll = () => {
  if (isAllSelected.value) {
    form.permissionIds = [];
  } else {
    form.permissionIds = [...allPermissionIds.value];
  }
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

    if ((result.status === 'Success' || result.data) && result.data) {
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
  font-size: 0.78rem;
  margin-right: 0.75rem;
  user-select: none;
  display: flex;
  align-items: flex-start;
}

.compact-checkbox input {
  margin-right: 0.35rem;
  margin-top: 0.2rem;
}

.perm-pill {
  padding: 0.25rem 0.45rem;
  border-radius: 6px;
  border: 1px solid #f0f0f0;
  background: #fafafa;
}

.perm-pill.is-sensitive {
  border-color: #ffd6d6;
  background: #fff7f7;
}

.perm-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.perm-code {
  font-size: 0.66rem;
  color: #7a7a7a;
  background: transparent;
  padding: 0;
}
</style>
