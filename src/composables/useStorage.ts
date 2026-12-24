import { api } from '@/boot/axios';

export function useStorage() {
  const getStorageImage = async (
    path: string | null | undefined
  ): Promise<string | null> => {
    if (!path) {
      return null;
    }

    if (/^(https?:\/\/|data:|blob:)/i.test(path)) {
      return path;
    }

    const encodedPath = path
      .replace(/^\/+/, '')
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/');

    try {
      const response = await api.get<Blob>(
        `/api/hcadmin/uploads/${encodedPath}`,
        {
          responseType: 'blob',
        }
      );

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
