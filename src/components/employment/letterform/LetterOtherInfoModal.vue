<template>
  <div class="modal" :class="{ 'is-active': modelValue }">
    <div class="modal-background" @click="closeModal"></div>

    <div class="modal-card" style="width: 680px; max-width: 95vw">
      <header class="modal-card-head">
        <p class="modal-card-title is-size-5 has-text-weight-semibold">
          Create Letter — {{ row?.employeeNo }} ({{ row?.employeeName }})
        </p>
        <button
          type="button"
          class="delete"
          aria-label="close"
          @click="closeModal"
        ></button>
      </header>

      <section class="modal-card-body">
        <!-- Section: Payroll Information (Opsional sesuai tipe surat) -->
        <div v-if="showPayroll" class="box mb-4">
          <h4 class="title is-6 mb-3">Payroll Information</h4>

          <template v-if="showPayrollDetail">
            <div class="field">
              <label class="label is-small">
                Gaji Pokok <span class="has-text-danger">*</span>
              </label>
              <div class="control">
                <input
                  v-model="form.gapok"
                  type="text"
                  class="input"
                  placeholder="Contoh: 10000000"
                  @input="formatNumberField('gapok')"
                />
              </div>
            </div>

            <div class="field">
              <label class="label is-small">
                T. Specialist <span class="has-text-danger">*</span>
              </label>
              <div class="control">
                <input
                  v-model="form.tSpesial"
                  type="text"
                  class="input"
                  placeholder="Contoh: 1500000"
                  @input="formatNumberField('tSpesial')"
                />
              </div>
            </div>

            <div class="field">
              <label class="label is-small">
                T. Khusus <span class="has-text-danger">*</span>
              </label>
              <div class="control">
                <input
                  v-model="form.tKhusus"
                  type="text"
                  class="input"
                  placeholder="Contoh: 1000000"
                  @input="formatNumberField('tKhusus')"
                />
              </div>
            </div>
          </template>

          <div v-if="showBantuanPenugasan" class="field">
            <label class="label is-small">
              B. Penugasan <span class="has-text-danger">*</span>
            </label>
            <div class="control">
              <input
                v-model="form.bantuanPenugasan"
                type="text"
                class="input"
                placeholder="Contoh: 500000"
                @input="formatNumberField('bantuanPenugasan')"
              />
            </div>
          </div>

          <div class="field">
            <label class="label is-small">
              B. Tempat Tinggal <span class="has-text-danger">*</span>
            </label>
            <div class="control">
              <input
                v-model="form.bantuanTempat"
                type="text"
                class="input"
                placeholder="Contoh: 750000"
                @input="formatNumberField('bantuanTempat')"
              />
            </div>
          </div>
        </div>

        <!-- Section: Other Information -->
        <div class="box">
          <h4 class="title is-6 mb-3">Other Information</h4>

          <div class="columns is-multiline">
            <div class="column is-6">
              <div class="field">
                <label class="label is-small">
                  Letter City <span class="has-text-danger">*</span>
                </label>
                <div class="control">
                  <input
                    v-model.trim="form.letterCity"
                    type="text"
                    class="input"
                    placeholder="Masukkan kota surat (mis. Jakarta)"
                  />
                </div>
              </div>
            </div>

            <div class="column is-6">
              <div class="field">
                <label class="label is-small">
                  Letter Date <span class="has-text-danger">*</span>
                </label>
                <div class="control">
                  <input v-model="form.letterDate" type="date" class="input" />
                </div>
              </div>
            </div>

            <!-- Conditional Surat Kuasa Fields (displayComp di Visualforce) -->
            <template v-if="showSuratKuasa">
              <div class="column is-12">
                <div class="field">
                  <label class="label is-small">
                    Surat Kuasa Name <span class="has-text-danger">*</span>
                  </label>
                  <div class="control">
                    <input
                      v-model.trim="form.letterSurat"
                      type="text"
                      class="input"
                      placeholder="Nama penerima/pemberi surat kuasa"
                    />
                  </div>
                </div>
              </div>

              <div class="column is-6">
                <div class="field">
                  <label class="label is-small">
                    Surat Kuasa No. <span class="has-text-danger">*</span>
                  </label>
                  <div class="control">
                    <input
                      v-model.trim="form.letterNoFs"
                      type="text"
                      class="input"
                      placeholder="Nomor Surat Kuasa"
                    />
                  </div>
                </div>
              </div>

              <div class="column is-6">
                <div class="field">
                  <label class="label is-small">
                    Surat Kuasa Date <span class="has-text-danger">*</span>
                  </label>
                  <div class="control">
                    <input v-model="form.letterTgl" type="date" class="input" />
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>

        <p v-if="validationError" class="help is-danger mt-2">
          {{ validationError }}
        </p>
      </section>

      <footer class="modal-card-foot is-justify-content-flex-end">
        <button type="button" class="button" @click="closeModal">Cancel</button>
        <button type="button" class="button is-primary" @click="handlePreview">
          Preview
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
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

const formatNumberField = (
  field: 'gapok' | 'tSpesial' | 'tKhusus' | 'bantuanPenugasan' | 'bantuanTempat'
) => {
  const digits = form[field].replace(/\D/g, '');
  form[field] = digits ? Number(digits).toLocaleString('id-ID') : '';
};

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
