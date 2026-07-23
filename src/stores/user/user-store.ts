import { defineStore } from 'pinia';
import { PermissionDto, UserDto } from './user';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';
import { useAppStore } from '../app/app-store';

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as UserDto | null,
    loadingPermission: false,
    permissionsLoaded: false,
    showProfileDialog: false,
    permissions: [] as string[],
  }),
  getters: {
    getUser: (state) => state.user,
    isShowProfileDialog: (state) => state.showProfileDialog,
    getPermissions: (state) => state.permissions,

    hasPermission: (state) => {
      return (permission?: string) => {
        if (!permission) return true;
        return state.permissions.includes(permission);
      };
    },
  },
  actions: {
    setShowProfileDialog(show: boolean) {
      this.showProfileDialog = show;
    },
    setUserProfile(user: UserDto) {
      if (this.user) {
        this.user.fullName = user.fullName;
        this.user.phone = user.phone;
        this.user.department = user.department;
        this.user.position = user.position;
        this.user.address = user.address;
        this.user.birthDate = user.birthDate;
        this.user.joinDate = user.joinDate;
      }
    },
    loadMyProfile() {
      const { getPrefixApiUrl } = useAppStore();
      api
        .get<DefaultResponse<UserDto>>(getPrefixApiUrl('profile'))
        .then((response) => {
          const { data } = response;
          this.user = data;
          if (this.user.profileImageUrl) {
            this.user.profileImageUrl =
              window.location.origin +
              '/api-storage?path=' +
              data.profileImageUrl;
          }
        });
    },
    async loadMyPermission() {
      const { getPrefixApiUrl } = useAppStore();

      try {
        this.loadingPermission = true;

        const response = await api.get<DefaultResponse<PermissionDto[]>>(
          getPrefixApiUrl('permissions/me')
        );

        const { data } = response;

        this.permissions = data.map((permission) => permission.code);
        this.permissionsLoaded = true;
      } catch (error) {
        console.error('Failed load permission', error);
        this.permissions = [];
        // Tetap tandai loaded agar tidak infinite retry
        this.permissionsLoaded = true;
      } finally {
        this.loadingPermission = false;
      }
    },
  },
});
