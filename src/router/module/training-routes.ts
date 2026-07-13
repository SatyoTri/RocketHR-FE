import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import TrainingDashboardPage from '@/pages/Training/DashboardPage.vue';
import TrainingProgramsPage from '@/pages/Training/ProgramsPage.vue';
import TrainingParticipantsPage from '@/pages/Training/ParticipantsPage.vue';
import TrainingCertificatesPage from '@/pages/Training/CertificatesPage.vue';

const trainingRoutes: RouteRecordRaw[] = [
  {
    path: '/training',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'training' },
    children: [
      { path: '', redirect: '/training/dashboard' },
      {
        name: 'training-dashboard',
        path: 'dashboard',
        component: TrainingDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'training' },
      },
      {
        name: 'training-programs',
        path: 'programs',
        component: TrainingProgramsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'training' },
      },
      {
        name: 'training-participants',
        path: 'participants',
        component: TrainingParticipantsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'training' },
      },
      {
        name: 'training-certificates',
        path: 'certificates',
        component: TrainingCertificatesPage,
        meta: { ...adminPrivateMeta, moduleKey: 'training' },
      },
    ],
  },
];

export { trainingRoutes };
