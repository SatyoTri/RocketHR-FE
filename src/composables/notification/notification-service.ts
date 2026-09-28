import { api } from '@/boot/axios';
import type { Notification } from './notification';
import type { PageDto } from '@/types/pagination/pagination';

export const notificationService = {
  async getNotification(params?: { page?: number; size?: number }) {
    const response = await api.get<PageDto<Notification>>(
      '/api/hcadmin/notifications',
      {
        params,
      }
    );

    return response;
  },

  async getUnreadCount() {
    const response = await api.get<number>(
      '/api/hcadmin/notifications/unread-count'
    );

    return response;
  },

  async markAsRead(id: string) {
    await api.put(`/api/hcadmin/notifications/${id}/read`);
  },
};
