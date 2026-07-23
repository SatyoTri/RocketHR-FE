import { computed } from 'vue';
import { useUserStore } from '@/stores/user/user-store';

export function usePermission() {
  const userStore = useUserStore();

  const hasPermission = (permission?: string): boolean => {
    if (!permission) return true;
    return userStore.hasPermission(permission);
  };

  const isLoadingPermission = computed(() => userStore.loadingPermission);

  const canAccess = (permission?: string) =>
    computed(() => hasPermission(permission));

  const hasAllPermissions = (permissions: string[]): boolean => {
    return permissions.every((p) => userStore.hasPermission(p));
  };

  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some((p) => userStore.hasPermission(p));
  };

  return {
    hasPermission,
    canAccess,
    hasAllPermissions,
    hasAnyPermission,
    isLoadingPermission: computed(
      () => userStore.loadingPermission || !userStore.permissionsLoaded
    ),
    permissionsLoaded: computed(() => userStore.permissionsLoaded),
    permissions: computed(() => userStore.permissions),
  };
}
