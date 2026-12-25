import { defineStore } from 'pinia';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';

export type CompanyStatus = 'ACTIVE' | 'SUSPENDED' | 'TRIAL';

export interface SuperAdminCompanyDto {
  id: string;
  name: string;
  code: string;
  logoUrl?: string | null;
  status: CompanyStatus;
  planId?: string | null;
  planCode?: string | null;
  planName?: string | null;
  maxEmployees: number;
  activeEmployeeCount: number;
  createdDate?: string;
  modifiedDate?: string;
}

export interface CreateCompanyPayload {
  name: string;
  code: string;
  logoUrl?: string;
  status?: CompanyStatus;
  planCode?: string;
  maxEmployees?: number;
  adminUsername: string;
  adminEmail: string;
  adminPassword: string;
}

export interface CreateCompanyResponse {
  company: SuperAdminCompanyDto;
  adminUserId: string;
  adminUsername: string;
  adminEmail: string;
}

export const useSuperAdminCompanyStore = defineStore('superAdminCompany', {
  state: () => ({
    companies: [] as SuperAdminCompanyDto[],
    loading: false,
    submitting: false,
  }),

  actions: {
    async fetchCompanies() {
      this.loading = true;
      try {
        const res = await api.get<
          any,
          DefaultResponse<SuperAdminCompanyDto[]>
        >('/api/superadmin/companies');
        this.companies = res?.data ?? [];
        return this.companies;
      } finally {
        this.loading = false;
      }
    },

    async createCompany(payload: CreateCompanyPayload) {
      this.submitting = true;
      try {
        const res = await api.post<
          any,
          DefaultResponse<CreateCompanyResponse>
        >('/api/superadmin/companies', payload);
        if (res?.data?.company) {
          this.companies = [res.data.company, ...this.companies];
        }
        return res?.data;
      } finally {
        this.submitting = false;
      }
    },

    async updateCompanyStatus(companyId: string, status: CompanyStatus) {
      this.submitting = true;
      try {
        const res = await api.patch<
          any,
          DefaultResponse<SuperAdminCompanyDto>
        >(`/api/superadmin/companies/${companyId}/status`, { status });
        if (res?.data) {
          const idx = this.companies.findIndex((c) => c.id === companyId);
          if (idx !== -1) {
            this.companies[idx] = res.data;
          }
        }
        return res?.data;
      } finally {
        this.submitting = false;
      }
    },

    async updateCompanyPlan(
      companyId: string,
      planCode: string,
      maxEmployees?: number
    ) {
      this.submitting = true;
      try {
        const res = await api.patch<
          any,
          DefaultResponse<SuperAdminCompanyDto>
        >(`/api/superadmin/companies/${companyId}/plan`, {
          planCode,
          maxEmployees,
        });
        if (res?.data) {
          const idx = this.companies.findIndex((c) => c.id === companyId);
          if (idx !== -1) {
            this.companies[idx] = res.data;
          }
        }
        return res?.data;
      } finally {
        this.submitting = false;
      }
    },
  },
});
