import { computed } from 'vue';
import { useUserStore } from '@/stores/user/user-store';

export const SENSITIVE_PII_PERMISSION = 'employee:pii:read_sensitive';
export const SENSITIVE_SALARY_PERMISSION = 'payroll:salary:read_sensitive';

export function usePermission() {
  const userStore = useUserStore();

  const hasPermission = (permission?: string): boolean => {
    if (!permission) return true;
    return userStore.hasPermission(permission);
  };

  const canAccess = (permission?: string) =>
    computed(() => hasPermission(permission));

  const hasAllPermissions = (permissions: string[]): boolean => {
    return permissions.every((p) => userStore.hasPermission(p));
  };

  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some((p) => userStore.hasPermission(p));
  };

  const canViewSensitivePii = computed(() =>
    hasPermission(SENSITIVE_PII_PERMISSION)
  );

  const canViewSensitiveSalary = computed(() =>
    hasPermission(SENSITIVE_SALARY_PERMISSION)
  );

  return {
    hasPermission,
    canAccess,
    hasAllPermissions,
    hasAnyPermission,
    canViewSensitivePii,
    canViewSensitiveSalary,
    isLoadingPermission: computed(
      () => userStore.loadingPermission || !userStore.permissionsLoaded
    ),
    permissionsLoaded: computed(() => userStore.permissionsLoaded),
    permissions: computed(() => userStore.permissions),
  };
}
