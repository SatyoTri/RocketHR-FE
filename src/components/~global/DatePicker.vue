<template>
  <div v-if="canAccess" :class="resolvedColumnClass">
    <div class="mb-1.5">
      <label class="mb-1.5 block text-[11px] font-semibold text-ink-muted">
        {{ label }}
        <span v-if="isRequiredIndicator" class="ml-0.5 text-semantic-danger">*</span>
      </label>

      <div>
        <div ref="datePickerRef" class="relative w-full">
          <div class="relative flex items-center">
            <input
              ref="inputRef"
              class="h-9.5 w-full rounded-lg border bg-surface pl-3 pr-9 text-sm font-medium tabular-nums text-ink-primary placeholder:text-ink-subtle transition-colors duration-150 focus:outline-none disabled:cursor-default disabled:border-border/80 disabled:bg-field-readonly disabled:text-ink-primary"
              :class="
                errorMessage
                  ? 'border-semantic-danger focus:border-semantic-danger focus:ring-2 focus:ring-semantic-danger/20'
                  : 'border-border hover:border-border-strong focus:border-brand-primary focus:ring-2 focus:ring-brand-ring/20'
              "
              type="text"
              :value="inputText"
              placeholder="DD/MM/YYYY"
              maxlength="10"
              autocomplete="off"
              :disabled="props.disabled"
              :aria-expanded="isOpen"
              aria-haspopup="dialog"
              @input="handleManualInput"
              @focus="handleInputFocus"
              @blur="handleInputBlur"
              @keydown.esc="closeDatePicker"
              @keydown.enter.prevent="handleEnter"
            />

            <Calendar
              class="absolute right-2.5 h-4 w-4 transition-colors"
              :class="
                props.disabled
                  ? 'cursor-not-allowed text-ink-subtle'
                  : 'cursor-pointer text-ink-muted hover:text-brand-primary'
              "
              @click="openDatePicker"
            />
          </div>

          <p
            v-if="errorMessage"
            class="mt-1 text-xs font-medium text-semantic-danger"
          >
            {{ errorMessage }}
          </p>
        </div>
      </div>
    </div>
  </div>

  <Teleport to="body">
    <div
      v-if="canAccess && isOpen"
      ref="popupRef"
      class="fixed z-[99999] max-h-[calc(100vh-16px)] w-[320px] max-w-[calc(100vw-16px)] overflow-y-auto rounded-xl border border-border bg-surface p-2 shadow-popover"
      :style="popupStyle"
      role="dialog"
      aria-label="Pilih tanggal"
      @keydown.esc.stop="closeDatePicker"
    >
      <div class="library-calendar">
        <VueDatePicker
          :model-value="selectedDate"
          :start-date="calendarStartDate"
          :year-range="calendarYearRange"
          :locale="englishLocale"
          :week-start="0"
          :auto-apply="true"
          :time-config="{ enableTimePicker: false }"
          :disabled="props.disabled"
          inline
          @update:model-value="handleCalendarSelect"
          @update-month-year="handleMonthYearChange"
        />
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
  inject,
  nextTick,
  onMounted,
  onUnmounted,
  watch,
} from 'vue';

import { VueDatePicker } from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import { enUS as englishLocale } from 'date-fns/locale';
import { Calendar } from '@iconoir/vue';

import { usePermission } from '@/composables/permission';
import { resolveFieldColumnClass } from '@/utils/gridColumn';

const props = defineProps<{
  label: string;
  modelValue?: string | number | null | Date;
  disabled?: boolean;
  columnClass?: string;
  permission?: string;
  rules?: Array<
    (val: string | number | null | Date | undefined) => boolean | string
  >;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void;
}>();

const inputRef = ref<HTMLInputElement | null>(null);
const datePickerRef = ref<HTMLDivElement | null>(null);
const popupRef = ref<HTMLDivElement | null>(null);

const isOpen = ref(false);
const errorMessage = ref('');
const inputText = ref('');

const { hasPermission } = usePermission();
const canAccess = computed(() => hasPermission(props.permission));
const resolvedColumnClass = computed(() =>
  resolveFieldColumnClass(props.columnClass)
);

function toDate(value: unknown): Date | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  let date: Date;

  if (value instanceof Date) {
    date = new Date(value.getTime());
  } else if (typeof value === 'number') {
    date = new Date(value);
  } else if (typeof value === 'string') {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) {
      date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    } else {
      date = new Date(value);
    }
  } else {
    return null;
  }

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(date: Date | null): string {
  if (!date) return '';

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).padStart(4, '0');

  return `${day}/${month}/${year}`;
}

/**
 * Mem-parsing tanggal secara ketat.
 * Contoh valid: 20/10/2026.
 * Contoh tidak valid: 31/02/2026.
 */
function parseManualDate(value: string): Date | null {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const date = new Date(year, month - 1, day);

  // Tolak tanggal yang tidak valid, misalnya 31 Februari.
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

const selectedDate = computed(() => toDate(props.modelValue));

// Sinkronisasi nilai dari parent ke input.
// Jangan menimpa input saat pengguna sedang mengetik.
watch(
  () => props.modelValue,
  (value) => {
    inputText.value = formatDate(toDate(value));
  },
  { immediate: true }
);

// ======================================================
// Input Manual
// ======================================================

function handleManualInput(event: Event) {
  const target = event.target as HTMLInputElement;

  // Ambil angka saja dan batasi maksimal 8 digit: DDMMYYYY.
  const digits = target.value.replace(/\D/g, '').slice(0, 8);

  // Format otomatis DD/MM/YYYY saat pengguna mengetik.
  let formatted = digits;

  if (digits.length > 2) {
    formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }

  if (digits.length > 4) {
    formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(
      4
    )}`;
  }

  inputText.value = formatted;
  target.value = formatted;
  errorMessage.value = '';

  // Proses tanggal setelah 8 digit lengkap dan valid.
  if (digits.length === 8) {
    const parsed = parseManualDate(formatted);

    if (parsed) {
      emit(
        'update:modelValue',
        new Date(
          parsed.getFullYear(),
          parsed.getMonth(),
          parsed.getDate()
        ).getTime()
      );

      syncVisibleMonth(parsed);
    } else {
      errorMessage.value = 'Tanggal tidak valid. Gunakan format DD/MM/YYYY.';
    }
  } else if (digits.length === 0) {
    emit('update:modelValue', null);
  }
}

function handleInputFocus() {
  errorMessage.value = '';
}

function handleInputBlur() {
  // Jika kosong, biarkan aturan required yang menentukan validitas.
  if (inputText.value.trim() === '') {
    validate();
    return;
  }

  const parsed = parseManualDate(inputText.value);

  if (!parsed) {
    errorMessage.value = 'Tanggal tidak valid. Gunakan format DD/MM/YYYY.';
    return;
  }

  inputText.value = formatDate(parsed);
  validate();
}

function handleEnter() {
  const parsed = parseManualDate(inputText.value);

  if (parsed) {
    inputText.value = formatDate(parsed);
    validate();
    closeDatePicker();
    return;
  }

  if (inputText.value.trim() !== '') {
    errorMessage.value = 'Tanggal tidak valid. Gunakan format DD/MM/YYYY.';
    return;
  }

  validate();
  closeDatePicker();
}

// ======================================================
// Pilih Bulan & Tahun
// ======================================================

const visibleYear = ref(new Date().getFullYear());
const visibleMonth = ref(new Date().getMonth());

const calendarStartDate = computed(
  () => new Date(visibleYear.value, visibleMonth.value, 1)
);

const calendarYearRange = computed<[number, number]>(() => [
  visibleYear.value - 100,
  visibleYear.value + 100,
]);

function syncVisibleMonth(date: Date) {
  visibleYear.value = date.getFullYear();
  visibleMonth.value = date.getMonth();
}

function handleMonthYearChange(value: { month: number; year: number }) {
  visibleMonth.value = value.month;
  visibleYear.value = value.year;
  schedulePopupPosition();
}

// ======================================================
// Memilih & Menghapus Tanggal
// ======================================================

function handleCalendarSelect(value: unknown) {
  const date = toDate(value);
  if (date) {
    selectDate(date);
  }
}

function selectDate(date: Date) {
  if (props.disabled) return;

  const selected = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  inputText.value = formatDate(selected);
  emit('update:modelValue', selected.getTime());

  errorMessage.value = '';
  closeDatePicker();
}

function selectToday() {
  selectDate(new Date());
}

function clearDate() {
  if (props.disabled) return;
  inputText.value = '';
  emit('update:modelValue', null);
  errorMessage.value = '';
  closeDatePicker();
}

// ======================================================
// Posisi Popup Teleport
// ======================================================

const popupStyle = ref<Record<string, string>>({
  top: '0px',
  left: '0px',
  visibility: 'hidden',
});

let positionFrame = 0;

function updatePopupPosition() {
  if (!isOpen.value) return;

  const anchor = datePickerRef.value;
  const popup = popupRef.value;

  if (!anchor || !popup) return;

  const rect = anchor.getBoundingClientRect();
  const gap = 6;
  const padding = 8;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;

  const popupWidth = popup.offsetWidth;
  const popupHeight = popup.offsetHeight;

  const maxLeft = Math.max(padding, viewportWidth - popupWidth - padding);
  const left = Math.max(padding, Math.min(rect.left, maxLeft));

  const spaceBelow = viewportHeight - rect.bottom - gap - padding;
  const spaceAbove = rect.top - gap - padding;

  let top: number;

  if (spaceBelow >= popupHeight) {
    top = rect.bottom + gap;
  } else if (spaceAbove >= popupHeight) {
    top = rect.top - popupHeight - gap;
  } else if (spaceBelow >= spaceAbove) {
    top = rect.bottom + gap;
  } else {
    top = rect.top - popupHeight - gap;
  }

  const maxTop = Math.max(padding, viewportHeight - popupHeight - padding);
  top = Math.max(padding, Math.min(top, maxTop));

  popupStyle.value = {
    top: `${top}px`,
    left: `${left}px`,
    visibility: 'visible',
  };
}

function schedulePopupPosition() {
  if (positionFrame) {
    cancelAnimationFrame(positionFrame);
  }
  positionFrame = requestAnimationFrame(() => {
    positionFrame = 0;
    updatePopupPosition();
  });
}

async function openDatePicker() {
  if (props.disabled || isOpen.value) return;

  const initialDate =
    parseManualDate(inputText.value) ?? selectedDate.value ?? new Date();
  syncVisibleMonth(initialDate);

  popupStyle.value = {
    top: '0px',
    left: '0px',
    visibility: 'hidden',
  };

  isOpen.value = true;
  await nextTick();

  updatePopupPosition();
  window.addEventListener('scroll', schedulePopupPosition, true);
  window.addEventListener('resize', schedulePopupPosition);
}

function removePositionListeners() {
  window.removeEventListener('scroll', schedulePopupPosition, true);
  window.removeEventListener('resize', schedulePopupPosition);

  if (positionFrame) {
    cancelAnimationFrame(positionFrame);
    positionFrame = 0;
  }
}

function closeDatePicker() {
  if (!isOpen.value) return;
  isOpen.value = false;
  removePositionListeners();
}

// ======================================================
// Klik di luar dan Escape
// ======================================================

function handleOutsideClick(event: MouseEvent) {
  if (!isOpen.value) return;
  const target = event.target;
  if (!(target instanceof Node)) return;

  const clickedInput = datePickerRef.value?.contains(target) ?? false;
  const clickedPopup = popupRef.value?.contains(target) ?? false;

  if (!clickedInput && !clickedPopup) {
    closeDatePicker();
  }
}

function handleDocumentKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeDatePicker();
  }
}

// ======================================================
// Permission, Validasi, & Form Context
// ======================================================

const isRequiredIndicator = computed(() => {
  if (!props.rules?.length) return false;
  return props.rules.some((rule) => typeof rule(null) === 'string');
});

const formContext = inject<{
  registerField: (fn: () => boolean) => void;
  unregisterField: (fn: () => boolean) => void;
} | null>('formContext', null);

const validate = (): boolean => {
  if (!canAccess.value) return true;

  // Input berisi teks tetapi belum menjadi tanggal valid.
  if (inputText.value.trim() !== '' && !parseManualDate(inputText.value)) {
    errorMessage.value = 'Tanggal tidak valid. Gunakan format DD/MM/YYYY.';
    return false;
  }

  if (props.rules?.length) {
    for (const rule of props.rules) {
      const result = rule(props.modelValue);
      if (typeof result === 'string') {
        errorMessage.value = result;
        return false;
      }
    }
  }

  errorMessage.value = '';
  return true;
};

watch(
  () => [canAccess.value, props.disabled] as const,
  ([allowed, disabled]) => {
    if (!allowed || disabled) {
      closeDatePicker();
    }
  }
);

let resizeObserver: ResizeObserver | null = null;

watch(isOpen, async (opened) => {
  if (!opened) {
    resizeObserver?.disconnect();
    resizeObserver = null;
    return;
  }

  await nextTick();

  if (popupRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      schedulePopupPosition();
    });
    resizeObserver.observe(popupRef.value);
  }
});

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick);
  document.addEventListener('keydown', handleDocumentKeydown);
  formContext?.registerField(validate);
});

onUnmounted(() => {
  document.removeEventListener('mousedown', handleOutsideClick);
  document.removeEventListener('keydown', handleDocumentKeydown);
  removePositionListeners();

  resizeObserver?.disconnect();
  resizeObserver = null;

  formContext?.unregisterField(validate);
});

defineExpose({ validate });
</script>

<style scoped>
.library-calendar :deep(.dp__main) {
  --dp-cell-size: 38px;
  --dp-cell-padding: 0px;
  --dp-border-color: transparent;
  --dp-menu-border-color: transparent;
}

.library-calendar :deep(.dp__calendar_header_separator) {
  display: none;
}

.library-calendar :deep(.dp__month_year_row) {
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--color-ink-primary);
  margin-bottom: 6px;
}

.library-calendar :deep(.dp__calendar_header_item) {
  color: var(--color-ink-muted);
  font-weight: 600;
  font-size: 0.75rem;
  padding: 6px 0;
}
</style>
