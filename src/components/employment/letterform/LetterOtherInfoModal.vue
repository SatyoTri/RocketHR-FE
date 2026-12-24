<template>
  <div class="modal" :class="{ 'is-active': modelValue }">
    <div class="modal-background" @click="closeModal"></div>

    <div class="modal-card custom-dialog-card">
      <!-- Header -->
      <header class="modal-card-head custom-dialog-head">
        <div>
          <p
            class="modal-card-title is-size-5 has-text-weight-bold has-text-grey-darker mb-1"
          >
            Other Information
          </p>
          <p class="is-size-7 has-text-grey">
            {{
              row?.employeeNo
                ? `${row.employeeNo} — ${row.employeeName}`
                : 'Search for an employee by name'
            }}
          </p>
        </div>

        <button
          type="button"
          class="custom-close-btn"
          aria-label="close"
          @click="closeModal"
        >
          <i class="fas fa-times"></i>
        </button>
      </header>

      <!-- Body -->
      <section class="modal-card-body custom-dialog-body">
        <div class="columns is-multiline">
          <!-- Letter City -->
          <SingleSelect
            label="Letter City"
            v-model="form.letterCity"
            url="/api/hcadmin/cities"
            label-key="name"
            value-key="name"
            placeholder="Select city..."
            :searchable="true"
            :initial-label="form.letterCity"
            column-class="is-12"
            :rules="[requiredRule]"
          />

          <!-- Surat Kuasa Name -->
          <CompactField
            v-if="showSuratKuasa"
            label="Surat Kuasa Name"
            v-model.trim="form.letterSurat"
            column-class="is-12"
            :rules="[requiredRule]"
          />

          <!-- Letter Date -->
          <DatePicker
            label="Letter Date"
            v-model="form.letterDate"
            column-class="is-12"
            :rules="[requiredRule]"
          />

          <!-- Surat Kuasa No. & Date -->
          <template v-if="showSuratKuasa">
            <CompactField
              label="Surat Kuasa No."
              v-model.trim="form.letterNoFs"
              column-class="is-12"
              :rules="[requiredRule]"
            />
            <DatePicker
              label="Surat Kuasa Date"
              v-model="form.letterTgl"
              column-class="is-12"
              :rules="[requiredRule]"
            />
          </template>

          <!-- Section: Payroll Information (Opsional sesuai tipe surat) -->
          <!-- <template v-if="showPayroll">
            <div class="column is-12 pt-4 pb-1">
              <hr class="my-2" />
              <p
                class="is-size-6 has-text-weight-semibold has-text-grey-darker"
              >
                Payroll Information
              </p>
            </div>

            <CompactField
              v-if="showPayrollDetail"
              label="Gaji Pokok"
              v-model="form.gapok"
              numeric-only
              :decimal-places="0"
              column-class="is-12"
              :rules="[requiredRule]"
            />
            <CompactField
              v-if="showPayrollDetail"
              label="T. Specialist"
              v-model="form.tSpesial"
              numeric-only
              :decimal-places="0"
              column-class="is-12"
              :rules="[requiredRule]"
            />
            <CompactField
              v-if="showPayrollDetail"
              label="T. Khusus"
              v-model="form.tKhusus"
              numeric-only
              :decimal-places="0"
              column-class="is-12"
              :rules="[requiredRule]"
            />
            <CompactField
              v-if="showBantuanPenugasan"
              label="B. Penugasan"
              v-model="form.bantuanPenugasan"
              numeric-only
              :decimal-places="0"
              column-class="is-12"
              :rules="[requiredRule]"
            />
            <CompactField
              label="B. Tempat Tinggal"
              v-model="form.bantuanTempat"
              numeric-only
              :decimal-places="0"
              column-class="is-12"
              :rules="[requiredRule]"
            />
          </template> -->
        </div>

        <p v-if="validationError" class="help is-danger mt-2">
          {{ validationError }}
        </p>
      </section>

      <!-- Footer -->
      <footer
        class="modal-card-foot custom-dialog-foot is-justify-content-flex-end"
      >
        <Button class="custom-print-btn" @click="handlePreview"> Print </Button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import Button from '@/components/~global/Button.vue';
import CompactField from '@/components/~global/CompactField.vue';
import SingleSelect from '@/components/~global/SingleSelect.vue';
import type { LetterResultDTO } from './LetterResultTable.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

export interface LetterOtherInfoPayload {
  row: LetterResultDTO;
  letterCity: string;
  letterDate: string;
  letterSurat?: string;
  letterNoFs?: string;
  letterTgl?: string;
  gapok?: string;
  tSpesial?: string;
  tKhusus?: string;
  bantuanPenugasan?: string;
  bantuanTempat?: string;
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    row: LetterResultDTO | null;
    showSuratKuasa?: boolean;
    showPayroll?: boolean;
    showPayrollDetail?: boolean;
    showBantuanPenugasan?: boolean;
  }>(),
  {
    showSuratKuasa: false,
    showPayroll: false,
    showPayrollDetail: false,
    showBantuanPenugasan: false,
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'preview', payload: LetterOtherInfoPayload): void;
}>();

const validationError = ref('');
const requiredRule = (value: unknown) =>
  value ? true : 'Field ini wajib diisi.';

const createInitialForm = () => ({
  letterCity: '',
  letterDate: new Date().toISOString().split('T')[0],
  letterSurat: '',
  letterNoFs: '',
  letterTgl: '',
  gapok: '',
  tSpesial: '',
  tKhusus: '',
  bantuanPenugasan: '',
  bantuanTempat: '',
});

const form = reactive(createInitialForm());

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      validationError.value = '';
      Object.assign(form, createInitialForm());
    }
  }
);

const closeModal = () => {
  emit('update:modelValue', false);
};

const handlePreview = () => {
  if (!props.row) return;

  if (!form.letterCity || !form.letterDate) {
    validationError.value = 'Letter City dan Letter Date wajib diisi.';
    return;
  }

  if (
    props.showSuratKuasa &&
    (!form.letterSurat || !form.letterNoFs || !form.letterTgl)
  ) {
    validationError.value =
      'Surat Kuasa Name, Surat Kuasa No., dan Surat Kuasa Date wajib diisi.';
    return;
  }

  // if (props.showPayroll) {
  //   if (
  //     props.showPayrollDetail &&
  //     (!form.gapok || !form.tSpesial || !form.tKhusus)
  //   ) {
  //     validationError.value =
  //       'Gaji Pokok, T. Specialist, dan T. Khusus wajib diisi.';
  //     return;
  //   }
  //   if (props.showBantuanPenugasan && !form.bantuanPenugasan) {
  //     validationError.value = 'B. Penugasan wajib diisi.';
  //     return;
  //   }
  //   if (!form.bantuanTempat) {
  //     validationError.value = 'B. Tempat Tinggal wajib diisi.';
  //     return;
  //   }
  // }

  validationError.value = '';
  emit('preview', {
    row: props.row,
    letterCity: form.letterCity,
    letterDate: form.letterDate,
    ...(props.showSuratKuasa && {
      letterSurat: form.letterSurat,
      letterNoFs: form.letterNoFs,
      letterTgl: form.letterTgl,
    }),
    ...(props.showPayroll && {
      ...(props.showPayrollDetail && {
        gapok: form.gapok.replace(/\./g, ''),
        tSpesial: form.tSpesial.replace(/\./g, ''),
        tKhusus: form.tKhusus.replace(/\./g, ''),
      }),
      ...(props.showBantuanPenugasan && {
        bantuanPenugasan: form.bantuanPenugasan.replace(/\./g, ''),
      }),
      bantuanTempat: form.bantuanTempat.replace(/\./g, ''),
    }),
  });
};
</script>

<style scoped>
.custom-dialog-card {
  width: 560px;
  max-width: 95vw;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
}

.custom-dialog-head {
  background-color: #ffffff;
  border-bottom: 1px solid #eceef2;
  padding: 1.25rem 1.5rem;
  align-items: flex-start;
  justify-content: space-between;
}

.custom-close-btn {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background-color: #ffffff;
  color: #4b5563;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.custom-close-btn:hover {
  background-color: #f3f4f6;
  color: #111827;
}

.custom-dialog-body {
  background-color: #ffffff;
  padding: 1.5rem 1.5rem 0.75rem;
}

/* Penyesuaian tampilan label & input di dalam CompactField */
.custom-dialog-body :deep(.label) {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.4rem;
}

.custom-dialog-body :deep(.input) {
  border-radius: 8px;
  border-color: #e5e7eb;
  box-shadow: none;
  height: 2.75rem;
  font-size: 0.9rem;
  color: #374151;
}

.custom-dialog-body :deep(.input:focus) {
  border-color: #9ca3af;
}

.custom-dialog-foot {
  background-color: #ffffff;
  border-top: none;
  padding: 0.75rem 1.5rem 1.5rem;
}

.custom-print-btn {
  background-color: #555555 !important;
  color: #ffffff !important;
  border: none !important;
  border-radius: 8px !important;
  padding: 0.55rem 1.6rem !important;
  font-weight: 600;
  font-size: 0.9rem;
}

.custom-print-btn:hover {
  background-color: #3f3f3f !important;
}
</style>
