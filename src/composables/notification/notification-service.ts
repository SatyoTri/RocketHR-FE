import { api } from '@/boot/axios';
import type { ApiResponse, PageDto } from '@/types/pagination/pagination';
import { Notification, UnreadCountResponse } from './notification';

export const notificationService = {
  async getNotification(params?: { page?: number; size?: number }) {
    const response = await api.get<ApiResponse<Notification>>(
      '/api/hcadmin/notifications',
      { params }
    );

    return response;
  },

  async getUnreadCount() {
    const response = await api.get<UnreadCountResponse>(
      '/api/hcadmin/notifications/unread-count'
    );

    return response;
  },

  async markAsRead(id: string) {
    await api.put(`/api/hcadmin/notifications/${id}/read`);
  },
};
