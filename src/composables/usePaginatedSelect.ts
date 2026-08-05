import { paginationRequest } from '@/types/pagination/apiHelper';
import {
  PageDto,
  PaginationDto,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { onMounted, onUnmounted, ref, watch } from 'vue';

export function usePaginatedSelect(url: string, defaultSortBy: string) {
  const isOpen = ref(false);
  const dropdownRef = ref<HTMLElement | null>(null);
  const options = ref<any[]>([]);
  const loading = ref(false);
  const searchQuery = ref('');
  const isLastPage = ref(false);

  const pagination = ref<PaginationDto>({
    page: 1,
    sortBy: defaultSortBy,
    rowsPerPage: 10,
    descending: false,
  });

  const fetchData = async () => {
    if (loading.value || isLastPage.value) return;
    loading.value = true;

    const searchParams = new URLSearchParams();
    if (searchQuery.value) {
      searchParams.append('search', searchQuery.value);
    }

    const tablePropsReq: TableRequestDto = {
      pagination: pagination.value,
      params: searchParams,
    };

    try {
      const response = await paginationRequest<any>(url, tablePropsReq);
      const pageDto: PageDto<any> = response.data;

      if (
        !pageDto.content ||
        pageDto.content.length < pagination.value.rowsPerPage
      ) {
        isLastPage.value = true;
      }

      if (pagination.value.page === 1) {
        options.value = pageDto.content;
      } else {
        options.value = [...options.value, ...pageDto.content];
      }
    } catch (err) {
      console.error('Gagal mengambil data dropdown', err);
    } finally {
      loading.value = false;
    }
  };

  const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
    if (isOpen.value && options.value.length === 0) {
      fetchData();
    }
  };

  const closeDropdown = () => {
    isOpen.value = false;
  };

  let debounceTimer: ReturnType<typeof setTimeout>;

  watch(searchQuery, () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      options.value = [];
      pagination.value.page = 1;
      isLastPage.value = false;
      fetchData();
    }, 500);
  });

  const handleScroll = (event: Event) => {
    const target = event.target as HTMLElement;
    const bottomThreshold = 5;
    const isBottom =
      target.scrollHeight - target.scrollTop <=
      target.clientHeight + bottomThreshold;

    if (isBottom && !loading.value && !isLastPage.value) {
      pagination.value.page++;
      fetchData();
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.value &&
      !dropdownRef.value.contains(event.target as Node)
    ) {
      closeDropdown();
    }
  };

  onMounted(() => document.addEventListener('click', handleClickOutside));
  onUnmounted(() => document.removeEventListener('click', handleClickOutside));

  return {
    isOpen,
    dropdownRef,
    options,
    loading,
    searchQuery,
    toggleDropdown,
    closeDropdown,
    handleScroll,
  };
}
