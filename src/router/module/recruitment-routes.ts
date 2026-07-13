import { RouteRecordRaw } from 'vue-router';
import ModuleLayout from '@/layouts/ModuleLayout.vue';
import { adminPrivateMeta } from '../app-type';

import RecruitmentDashboardPage from '@/pages/Recruitment/DashboardPage.vue';
import RecruitmentJobsPage from '@/pages/Recruitment/JobsPage.vue';
import RecruitmentApplicantsPage from '@/pages/Recruitment/ApplicantsPage.vue';
import RecruitmentInterviewsPage from '@/pages/Recruitment/InterviewsPage.vue';

const recruitmentRoutes: RouteRecordRaw[] = [
  {
    path: '/recruitment',
    component: ModuleLayout,
    meta: { ...adminPrivateMeta, moduleKey: 'recruitment' },
    children: [
      { path: '', redirect: '/recruitment/dashboard' },
      {
        name: 'recruitment-dashboard',
        path: 'dashboard',
        component: RecruitmentDashboardPage,
        meta: { ...adminPrivateMeta, moduleKey: 'recruitment' },
      },
      {
        name: 'recruitment-jobs',
        path: 'jobs',
        component: RecruitmentJobsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'recruitment' },
      },
      {
        name: 'recruitment-applicants',
        path: 'applicants',
        component: RecruitmentApplicantsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'recruitment' },
      },
      {
        name: 'recruitment-interviews',
        path: 'interviews',
        component: RecruitmentInterviewsPage,
        meta: { ...adminPrivateMeta, moduleKey: 'recruitment' },
      },
    ],
  },
];

export { recruitmentRoutes };
