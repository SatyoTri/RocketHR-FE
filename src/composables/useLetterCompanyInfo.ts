import { computed, type ComputedRef } from 'vue';
import { useAuthStore } from '@/stores/authentication/auth-store';

export function useLetterCompanyInfo(fields: ComputedRef<Record<string, any>>) {
  const authStore = useAuthStore();

  const companyName = computed(() => {
    const val =
      fields.value?.companyName ||
      fields.value?.company ||
      authStore.currentCompany?.name;
    if (!val || val === 'null') return 'Perusahaan';
    return String(val);
  });

  const companyNameUpper = computed(() => companyName.value.toUpperCase());

  const companyAddress = computed(() => {
    const val = fields.value?.companyAddress;
    if (!val || val === 'null') return 'Jakarta';
    return String(val);
  });

  const companyLogoUrl = computed(() => {
    const val = fields.value?.companyLogo || authStore.currentCompany?.logoUrl;
    return val && val !== 'null' ? String(val) : '';
  });

  return {
    companyName,
    companyNameUpper,
    companyAddress,
    companyLogoUrl,
  };
}
