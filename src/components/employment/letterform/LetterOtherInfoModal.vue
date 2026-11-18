<template>
  <div class="modal" :class="{ 'is-active': modelValue }">
    <div class="modal-background" @click="closeModal"></div>

    <div class="modal-card" style="width: 680px; max-width: 95vw">
      <header class="modal-card-head">
        <p class="modal-card-title is-size-5 has-text-weight-semibold">
          Create Letter — {{ row?.employeeNo }} ({{ row?.employeeName }})
        </p>
        <Button
          color="text"
          size="small"
          icon-left="fas fa-times"
          aria-label="close"
          @click="closeModal"
        />
      </header>

      <section class="modal-card-body">
        <!-- Section: Payroll Information (Opsional sesuai tipe surat) -->
        <div v-if="showPayroll" class="box mb-4">
          <h4 class="title is-6 mb-3">Payroll Information</h4>

          <div class="columns is-multiline">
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
          </div>
        </div>

        <!-- Section: Other Information -->
        <div class="box">
          <h4 class="title is-6 mb-3">Other Information</h4>

          <div class="columns is-multiline">
            <CompactField
              label="Letter City"
              v-model.trim="form.letterCity"
              column-class="is-6"
              :rules="[requiredRule]"
            />
            <CompactField
              label="Letter Date"
              v-model="form.letterDate"
              type="date"
              column-class="is-6"
              :rules="[requiredRule]"
            />

            <!-- Conditional Surat Kuasa Fields (displayComp di Visualforce) -->
            <template v-if="showSuratKuasa">
              <CompactField
                label="Surat Kuasa Name"
                v-model.trim="form.letterSurat"
                column-class="is-12"
                :rules="[requiredRule]"
              />
              <CompactField
                label="Surat Kuasa No."
                v-model.trim="form.letterNoFs"
                column-class="is-6"
                :rules="[requiredRule]"
              />
              <CompactField
                label="Surat Kuasa Date"
                v-model="form.letterTgl"
                type="date"
                column-class="is-6"
                :rules="[requiredRule]"
              />
            </template>
          </div>
        </div>

        <p v-if="validationError" class="help is-danger mt-2">
          {{ validationError }}
        </p>
      </section>

      <footer class="modal-card-foot is-justify-content-flex-end">
        <Button color="secondary" @click="closeModal">Cancel</Button>
        <Button @click="handlePreview">
          Preview
        </Button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import Button from '@/components/~global/Button.vue';
import CompactField from '@/components/~global/CompactField.vue';
import type { LetterResultDTO } from './LetterResultTable.vue'; // Sesuaikan path import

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

  if (props.showPayroll) {
    if (
      props.showPayrollDetail &&
      (!form.gapok || !form.tSpesial || !form.tKhusus)
    ) {
      validationError.value =
        'Gaji Pokok, T. Specialist, dan T. Khusus wajib diisi.';
      return;
    }
    if (props.showBantuanPenugasan && !form.bantuanPenugasan) {
      validationError.value = 'B. Penugasan wajib diisi.';
      return;
    }
    if (!form.bantuanTempat) {
      validationError.value = 'B. Tempat Tinggal wajib diisi.';
      return;
    }
  }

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
