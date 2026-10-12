import { ref } from 'vue';

export interface NotificationAction {
  label: string;
  onClick?: () => void;
  style?: 'primary' | 'secondary';
}

export interface NotificationItem {
  id: number;
  type: string;
  title?: string;
  message: string;
  actions?: NotificationAction[];
  duration?: number;
}

const notifications = ref<NotificationItem[]>([]);
let nextId = 0;

export function useNotify() {
  const notify = ({
    type = 'info',
    title,
    message,
    actions,
    duration = 3000,
  }: {
    type?: string;
    title?: string;
    message: string;
    actions?: NotificationAction[];
    duration?: number;
  }) => {
    const id = nextId++;

    notifications.value.push({ id, type, title, message, actions, duration });

    // Jika duration > 0, toast akan otomatis hilang
    if (duration > 0) {
      setTimeout(() => {
        removeNotify(id);
      }, duration);
    }
  };

  const removeNotify = (id: number) => {
    notifications.value = notifications.value.filter((n) => n.id !== id);
  };

  return { notify, notifications, removeNotify };
}
