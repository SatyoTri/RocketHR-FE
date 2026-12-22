<template>
  <div class="portal-container container is-fluid px-0 py-0">
    <main class="main-content">
      <!-- Top Section Grid -->
      <div class="top-section columns is-variable is-4 mb-5">
        <div class="column">
          <PortalGreetingBanner
            class="greeting-banner h-100"
            @view-detail="handleViewDetail"
          />
        </div>
        <div class="column is-6-desktop is-12-tablet">
          <PortalAnnouncements
            class="announcements-section h-100"
            @view-all="handleViewAllAnnouncements"
          />
        </div>
      </div>

      <!-- Super Admin Quick Banner -->
      <div
        v-if="authStore.isSuperAdmin"
        class="notification is-info is-light is-flex is-justify-content-space-between is-align-items-center mb-4"
      >
        <div>
          <p class="has-text-weight-bold mb-1">Mode Platform Super Admin</p>
          <p class="is-size-7 mb-0">
            Kelola seluruh perusahaan tenant, paket langganan, kuota karyawan,
            dan onboarding perusahaan baru.
          </p>
        </div>
        <button
          class="button is-info is-small has-text-weight-semibold ml-3"
          @click="goTo('/superadmin/companies')"
        >
          Buka Manajemen Tenant
        </button>
      </div>

      <!-- Modules Section -->
      <section class="modules-section mt-4">
        <!-- Menu Header -->
        <div
          class="menu-header is-flex is-justify-content-space-between is-align-items-center mb-4"
        >
          <h2 class="title is-5 mb-0 has-text-slate">All Modules</h2>
          <button
            class="button is-small is-text p-0 btn-see-all"
            @click="handleSeeAllModules"
          >
            <span>See All</span>
            <span class="icon is-small ml-1">
              <i class="fas fa-arrow-right"></i>
            </span>
          </button>
        </div>

        <!-- Menu Grid -->
        <div class="columns is-multiline is-variable is-3">
          <div
            v-for="module in modules"
            :key="module.key"
            class="column is-12-mobile is-4-tablet is-one-fifth-desktop"
          >
            <div
              class="card module-card h-100 p-4 is-flex is-flex-direction-column is-justify-content-space-between container-card"
            >
              <div class="card-body media mb-1">
                <div class="media-left mr-3">
                  <span class="icon is-medium icon-wrap">
                    <component :is="module.icon" :width="20" :height="20" />
                  </span>
                </div>
                <div class="media-content overflow-hidden">
                  <p class="title is-6 mb-1 line-clamp-1">{{ module.title }}</p>
                  <p class="subtitle is-7 has-text-grey line-clamp-2">
                    {{ module.description }}
                  </p>
                </div>
              </div>
              <hr class="primary" />

              <Button
                color="primary"
                size="small"
                @click="goTo(module.basePath)"
              >
                Open
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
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
.container-card {
  background-color: #ffffff;
}

hr.primary {
  border: none;
  height: 1px;
  background-color: var(--color-primary-200);
}
/* Utility Height */
.h-100 {
  height: 100%;
}

.has-text-slate {
  color: #0f172a;
}

.font-semibold {
  font-weight: 600;
}

/* Custom Module Card Adjustments */
.module-card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.module-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.icon-wrap {
  color: #334155;
  font-size: 1.25rem;
}

/* Button See All Hover */
.btn-see-all {
  color: #475569 !important;
  text-decoration: none !important;
  font-weight: 600;
  font-size: 0.8rem;
}

.btn-see-all:hover {
  color: #0f172a !important;
}

/* Clamp Text untuk menjaga tinggi kartu konsisten */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
