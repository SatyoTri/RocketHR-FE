import { ref } from 'vue';

const notifications = ref<{ id: number; type: string; message: string }[]>([]);
let nextId = 0;

export function useNotify() {
  const notify = ({
    type = 'info',
    message,
  }: {
    type?: string;
    message: string;
  }) => {
    const id = nextId++;

    notifications.value.push({ id, type, message });

    setTimeout(() => {
      removeNotify(id);
    }, 3000);
  };

  const removeNotify = (id: number) => {
    notifications.value = notifications.value.filter((n) => n.id !== id);
  };

  return { notify, notifications, removeNotify };
}
