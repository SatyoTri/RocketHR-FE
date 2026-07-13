import { DefaultResponse } from '@/types/response';
import { useNotify } from './notify';

export const useError = (
  callbackFn?: (error: DefaultResponse<unknown>) => void
) => {
  const { notify } = useNotify();

  const handleError = (error: Error | DefaultResponse<unknown>) => {
    if (!('code' in error) || !error.errors || !error.errors.length) {
      notify({
        message: (error as any).message || 'Unknown error',
      });
      return;
    }

    if (callbackFn) {
      callbackFn(error as DefaultResponse<unknown>);
    } else if ((error as any).errors) {
      console.log('error.errors: ', (error as any).errors);
      for (let i = 0; i < (error as any).errors.length; i++) {
        const errResp = (error as any).errors[i] as unknown as {
          field: string;
          tag: string;
        };
        notify({
          message: `${errResp?.field} ${errResp?.tag} failed`,
        });
      }
    }
  };

  return { handleError };
};
