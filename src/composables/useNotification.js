// import { reactive } from 'vue';

// export type NotificationType =
//   | 'is-primary'
//   | 'is-link'
//   | 'is-info'
//   | 'is-success'
//   | 'is-warning'
//   | 'is-danger'
//   | string;

// export interface NotificationItem {
//   id: number;
//   message: string;
//   type: NotificationType;
// }

// export interface NotifyOptions {
//   message: string;
//   type?: NotificationType;
//   duration?: number;
// }

// export const notifications = reactive<NotificationItem[]>([]);

// let notifId: number = 0;

// export function notify({ message, type = 'is-info', duration = 3000 }: NotifyOptions): void {
//   const id = notifId++;

//   notifications.push({ id, message, type });

//   // Hapus otomatis setelah durasi habis
//   setTimeout(() => {
//     closeNotify(id);
//   }, duration);
// }

// export function closeNotify(id: number): void {
//   const index = notifications.findIndex(n => n.id === id);
//   if (index !== -1) {
//     notifications.splice(index, 1);
//   }
// }
