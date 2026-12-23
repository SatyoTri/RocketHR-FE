<template>
  <div class="space-y-8">
    <!-- Top Hero & Announcements Grid -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <PortalGreetingBanner
          class="h-full"
          @view-detail="handleViewDetail"
        />
      </div>
      <div class="lg:col-span-6">
        <PortalAnnouncements
          class="h-full"
          @view-all="handleViewAllAnnouncements"
        />
      </div>
    </div>

    <!-- Super Admin Quick Banner -->
    <div
      v-if="authStore.isSuperAdmin"
      class="superadmin-banner flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
    >
      <div class="flex items-start gap-3.5">
        <div class="superadmin-icon flex shrink-0 items-center justify-center">
          <i class="fas fa-shield-alt text-base text-white"></i>
        </div>
        <div>
          <p class="font-display text-sm font-bold text-brand-primary">
            Mode Platform Super Admin
          </p>
          <p class="mt-0.5 text-xs text-ink-secondary">
            Kelola seluruh perusahaan tenant, paket langganan, kuota karyawan,
            dan onboarding perusahaan baru.
          </p>
        </div>
      </div>
      <Button
        color="primary"
        size="small"
        @click="goTo('/superadmin/companies')"
      >
        Buka Manajemen Tenant
      </Button>
    </div>

    <!-- All Modules 5-Column Grid Section -->
    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="font-display text-lg font-bold text-brand-primary">
          All Modules
        </h2>

        <button
          type="button"
          class="see-all-btn inline-flex items-center gap-1.5"
          @click="handleSeeAllModules"
        >
          <span>See All</span>
          <i class="fas fa-arrow-right text-[11px]"></i>
        </button>
      </div>

      <div
        class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        <div
          v-for="(module, idx) in modules"
          :key="module.key"
          class="module-card group flex flex-col justify-between"
          @click="goTo(module.basePath)"
        >
          <div class="flex items-start gap-3">
            <div
              class="module-icon-badge flex shrink-0 items-center justify-center"
              :class="getModuleIconTone(module.key, idx)"
            >
              <component :is="module.icon" :width="20" :height="20" />
            </div>

            <div class="min-w-0 flex-1">
              <h3
                class="font-display text-sm font-bold text-brand-primary line-clamp-1"
              >
                {{ module.title }}
              </h3>
              <p class="mt-1 text-xs leading-snug text-ink-muted line-clamp-2">
                {{ module.description }}
              </p>
            </div>
          </div>

          <button
            type="button"
            class="btn-open-module mt-5 w-full"
            @click.stop="goTo(module.basePath)"
          >
            Open
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { computed } from 'vue';
import { getAccessibleModules } from '@/config/modules';
import PortalAnnouncements from './PortalAnnouncements.vue';
import PortalGreetingBanner from './PortalGreetingBanner.vue';
import Button from '@/components/~global/Button.vue';
import { useAuthStore } from '@/stores/authentication/auth-store';

const router = useRouter();
const authStore = useAuthStore();

const modules = computed(() => getAccessibleModules());

const MODULE_TONES = [
  'bg-[#EBF3FF] text-[#0056B3]', // Blue
  'bg-[#E0F2FE] text-[#0284C7]', // Sky
  'bg-[#FFEDD5] text-[#C2410C]', // Peach / Amber
  'bg-[#DCFCE7] text-[#15803D]', // Emerald
  'bg-[#FEF3C7] text-[#B45309]', // Gold / Yellow
  'bg-[#F1F5F9] text-[#475569]', // Slate
  'bg-[#E0E7FF] text-[#3730A3]', // Indigo-Blue
  'bg-[#FCE7F3] text-[#BE185D]', // Rose
  'bg-[#CCFBF1] text-[#0F766E]', // Teal
];

const getModuleIconTone = (key: string, idx: number) => {
  const k = key.toLowerCase();
  if (k.includes('dashboard')) return MODULE_TONES[0];
  if (k.includes('personal') || k.includes('employee')) return MODULE_TONES[1];
  if (k.includes('employment')) return MODULE_TONES[2];
  if (k.includes('position')) return MODULE_TONES[3];
  if (k.includes('payroll')) return MODULE_TONES[4];
  if (k.includes('setting') || k.includes('role')) return MODULE_TONES[5];
  if (k.includes('report')) return MODULE_TONES[3];
  return MODULE_TONES[idx % MODULE_TONES.length];
};

const goTo = (path: string) => {
  if (path) router.push(path);
};

const handleViewDetail = () => {
  // Logic untuk view detail turnover
};

const handleViewAllAnnouncements = () => {
  // Logic untuk view all announcements
};

const handleSeeAllModules = () => {
  // Logic untuk lihat semua modul
};
</script>

<style scoped>
.superadmin-banner {
  background: linear-gradient(135deg, #ebf3ff 0%, #f8fafd 100%);
  border: 1px solid var(--color-brand-border);
  border-radius: 16px;
  padding: 16px 20px;
}

.superadmin-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(145deg, #002b5b 0%, #0056b3 100%);
}

.see-all-btn {
  border: none;
  background: transparent;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-brand-action);
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.see-all-btn:hover {
  background: var(--color-brand-soft);
}

.module-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 18px;
  min-height: 148px;
  cursor: pointer;
  box-shadow: var(--shadow-card);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.module-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-brand-border);
  box-shadow: var(--shadow-card-hover);
}

.module-icon-badge {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  transition: transform 0.2s ease;
}

.module-card:hover .module-icon-badge {
  transform: scale(1.05);
}

.btn-open-module {
  background: var(--color-brand-primary);
  color: #ffffff;
  border: none;
  border-radius: 9px;
  padding: 8px 12px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.btn-open-module:hover {
  background: var(--color-brand-hover);
}
</style>
