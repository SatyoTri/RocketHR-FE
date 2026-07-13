// import PermissionDto, { PermissionFilterDto } from '@/types/permission';
// import { Ref, ref } from 'vue';
// import { useError } from './error';
// import { useFilter } from './filter';
// import {
//   PageTableDto,
//   QTablePropsOnRequest,
//   QTablePropsOnRequestPagination,
// } from '@/types/pagination/pagination';
// import { AxiosInstance } from 'axios';
// import { usePagination } from './pagination/pagination';

// const INITIAL_PAGE = 0;
// const ROWS_PER_PAGE = -1;

// export const usePermission = () => {
//   const headerMenus = ref<PermissionDto[]>([]);
//   const { handleError } = useError();
//   const loading = ref(false);
//   const apiRequest = ref(null as null | AbortController);
//   const pagination: Ref<NonNullable<QTablePropsOnRequestPagination>> = ref({
//     sortBy: 'created_at',
//     descending: true,
//     page: INITIAL_PAGE,
//     rowsPerPage: ROWS_PER_PAGE,
//   });
//   const getMyPermission = async (api: AxiosInstance, module?: string) => {
//     const { paginationRequest } = usePagination(api);
//     const { toFilterParams } = useFilter({
//       feature: module ? 'ne' : 'eq',
//     });

//     const params: PermissionFilterDto = {
//       feature: '*',
//       action: '*',
//     };
//     if (module) {
//       params.module = module;
//     }
//     const filterParams = toFilterParams(params);
//     const propsRequest: QTablePropsOnRequest = {
//       pagination: pagination.value,
//       getCellValue: () => {
//         return '';
//       },
//       params: filterParams,
//     };
//     if (apiRequest.value) {
//       apiRequest.value.abort();
//     }

//     apiRequest.value = new AbortController();
//     loading.value = true;
//     await paginationRequest<PermissionDto>(
//       '/api/iam/me/permissions',
//       propsRequest,
//       pagination,
//       apiRequest.value.signal
//     )
//       .then((response: PageTableDto<PermissionDto>) => {
//         headerMenus.value = response.contents;
//         loading.value = false;
//         apiRequest.value = null;
//       })
//       .catch((error: any) => {
//         console.error('Error fetching permissions:', error);
//         handleError(error);
//         loading.value = false;
//         apiRequest.value = null;
//       });
//   };

//   return {
//     getMyPermission,
//     headerMenus,
//     loading,
//   };
// };
