import { api } from '@/boot/axios';

export function useStorage() {
  const getStorageImage = async (
    path: string | null | undefined
  ): Promise<string | null> => {
    if (!path) {
      return null;
    }

    try {
      const response = await api.get<Blob>(`/api/storage/${path}`, {
        responseType: 'blob',
      });

      return URL.createObjectURL(response);
    } catch (error) {
      console.error('Failed to load storage image:', error);

      return null;
    }
  };

  return {
    getStorageImage,
  };
}
