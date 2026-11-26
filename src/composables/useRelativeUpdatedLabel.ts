import { computed, ref } from 'vue';

/**
 * Label "Updated x ago" untuk halaman list (pola sama seperti EmploymentPage).
 * Panggil start() di onMounted dan stop() di onBeforeUnmount.
 */
export const useRelativeUpdatedLabel = () => {
  const lastRefreshedAt = ref<number | null>(null);
  const currentTime = ref(Date.now());

  let relativeTimeTimer: ReturnType<typeof setInterval> | undefined;

  const updatedLabel = computed(() => {
    if (lastRefreshedAt.value === null) return 'Not updated yet';

    const seconds = Math.max(
      0,
      Math.floor((currentTime.value - lastRefreshedAt.value) / 1000)
    );

    if (seconds < 5) return 'Updated just now';
    if (seconds < 60) return `Updated ${seconds} seconds ago`;

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60)
      return `Updated ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24)
      return `Updated ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;

    const days = Math.floor(hours / 24);
    return `Updated ${days} ${days === 1 ? 'day' : 'days'} ago`;
  });

  const handleTableRefreshed = (timestamp: number) => {
    lastRefreshedAt.value = timestamp;
    currentTime.value = Date.now();
  };

  const start = () => {
    relativeTimeTimer = setInterval(() => {
      currentTime.value = Date.now();
    }, 1000);
  };

  const stop = () => {
    if (relativeTimeTimer) clearInterval(relativeTimeTimer);
  };

  return { updatedLabel, handleTableRefreshed, start, stop };
};
