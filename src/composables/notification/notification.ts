export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  referenceType?: string;
  referenceId?: string;
  isRead: boolean;
  createdDate: string;
}

export interface UnreadCountResponse {
  count: number;
}
