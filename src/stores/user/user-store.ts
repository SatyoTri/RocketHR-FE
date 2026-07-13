import { defineStore } from 'pinia';
import { UserDto } from './user';
import { api } from '@/boot/axios';
import { DefaultResponse } from '@/types/response';
import { useAppStore } from '../app/app-store';

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as UserDto | null,
    loadingPermission: true,
    showProfileDialog: false,
  }),
  getters: {
    getUser: (state) => state.user,
    isShowProfileDialog: (state) => state.showProfileDialog,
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
  },
});
