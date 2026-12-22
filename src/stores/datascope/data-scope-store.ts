import { defineStore } from 'pinia';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';

export type DataScopeType =
  | 'ALL'
  | 'ORG_SUBTREE'
  | 'LOCATION'
  | 'DIRECT_REPORTS'
  | 'SELF';

export interface UserDataScopeDto {
  id: string;
  userId: string;
  module: string;
  scopeType: DataScopeType;
  targetId?: string | null;
  createdDate?: string;
}

export interface CreateUserDataScopePayload {
  userId: string;
  module: string;
  scopeType: DataScopeType;
  targetId?: string | null;
}

export const useDataScopeStore = defineStore('dataScope', {
  state: () => ({
    scopes: [] as UserDataScopeDto[],
    loading: false,
    submitting: false,
  }),

  actions: {
    async fetchByUserId(userId: string) {
      if (!userId) {
        this.scopes = [];
        return [];
      }
      this.loading = true;
      try {
        const res = await api.get<any, DefaultResponse<UserDataScopeDto[]>>(
          '/api/hcadmin/data-scopes',
          { params: { userId } }
        );
        this.scopes = res?.data ?? [];
        return this.scopes;
      } finally {
        this.loading = false;
      }
    },

    async createScope(payload: CreateUserDataScopePayload) {
      this.submitting = true;
      try {
        const res = await api.post<any, DefaultResponse<UserDataScopeDto>>(
          '/api/hcadmin/data-scopes',
          payload
        );
        if (res?.data) {
          this.scopes = [...this.scopes, res.data];
        }
        return res?.data;
      } finally {
        this.submitting = false;
      }
    },

    async deleteScope(id: string) {
      this.submitting = true;
      try {
        await api.delete(`/api/hcadmin/data-scopes/${id}`);
        this.scopes = this.scopes.filter((s) => s.id !== id);
      } finally {
        this.submitting = false;
      }
    },
  },
});
