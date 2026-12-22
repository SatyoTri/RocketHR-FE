<template>
  <div class="space-y-8">
    <!-- Top Hero & Announcements Grid -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <PortalGreetingBanner
          class="h-full"
          @view-detail="handleViewDetail"
        />
      </div>
      <div class="lg:col-span-5">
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
          <p class="font-display text-sm font-bold text-ink-primary">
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

    <!-- Modules Grid Section -->
    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="font-display text-lg font-bold text-ink-primary">
            Workspace Modules
          </h2>
          <p class="text-xs text-ink-muted">
            Pilih modul HRIS untuk mulai mengelola data dan operasional
          </p>
        </div>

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
        class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <div
          v-for="module in modules"
          :key="module.key"
          class="module-card group flex flex-col justify-between"
          @click="goTo(module.basePath)"
        >
          <div>
            <div class="mb-4 flex items-start justify-between gap-3">
              <div class="module-icon-badge flex items-center justify-center">
                <component :is="module.icon" :width="21" :height="21" />
              </div>
              <span class="module-arrow">
                <i class="fas fa-arrow-right text-xs"></i>
              </span>
            </div>

            <h3 class="font-display text-[0.95rem] font-bold text-ink-primary line-clamp-1">
              {{ module.title }}
            </h3>
            <p class="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
              {{ module.description }}
            </p>
          </div>

          <div class="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
            <span class="text-[11px] font-semibold text-brand-primary">
              Open Module
            </span>
            <span class="h-1.5 w-1.5 rounded-full bg-brand-primary/60 transition-transform group-hover:scale-150 group-hover:bg-brand-primary"></span>
          </div>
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
  background: linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%);
  border: 1px solid var(--color-brand-border);
  border-radius: 16px;
  padding: 16px 20px;
}

.superadmin-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
}

.see-all-btn {
  border: none;
  background: transparent;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-brand-primary);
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
  padding: 20px;
  cursor: pointer;
  box-shadow: var(--shadow-card);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.module-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: var(--shadow-card-hover);
}

.module-icon-badge {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--color-brand-soft);
  color: var(--color-brand-primary);
  border: 1px solid var(--color-brand-border);
  transition: all 0.2s ease;
}

.module-card:hover .module-icon-badge {
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 8px 16px -6px rgba(79, 70, 229, 0.55);
}

.module-arrow {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-ink-subtle);
  background: var(--color-surface-subtle);
  transition: all 0.2s ease;
}

.module-card:hover .module-arrow {
  background: var(--color-brand-soft);
  color: var(--color-brand-primary);
  transform: translateX(2px);
}
</style>
