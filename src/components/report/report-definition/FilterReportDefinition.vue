<template>
  <div class="box mb-3">
    <div class="is-flex is-justify-content-space-between is-align-items-center">
      <h2 class="title is-6 mb-0">Dynamic Filters</h2>
    </div>

    <div
      v-for="(condition, index) in conditions"
      :key="index"
      class="is-flex is-align-items-center mb-2"
      style="gap: 12px"
    >
      <!-- 1. Select Field -->
      <div style="flex: 1.5">
        <FilterSelect
          v-model="condition.fieldId"
          :url="filterMetadataUrl"
          label=""
          placeholder="Select field..."
          labelKey="label"
          valueKey="id"
          :searchable="true"
          @change="(fieldObj) => handleFieldChange(index, fieldObj)"
          :initial-label="condition.path"
        />
      </div>

      <!-- 2. Select Operator -->
      <div style="flex: 1.2">
        <Dropdown
          v-model="condition.operator"
          :options="operatorOptions"
          label-key="label"
          value-key="value"
          placeholder="Operator..."
          :disabled="!condition.fieldId"
          :initial-label="getOperatorLabel(condition.operator)"
          @change="handleOperatorChange(index)"
        />
      </div>

      <!-- 3. Select Input Type (Text / Date) -->
      <div style="flex: 0.8">
        <Dropdown
          v-model="condition.valueType"
          :options="valueTypeOptions"
          label-key="label"
          value-key="value"
          placeholder="Type..."
          :disabled="!condition.fieldId || isNullOperator(condition.operator)"
          :initial-label="getValueTypeLabel(condition.valueType)"
          @change="handleValueTypeChange(index)"
        />
      </div>

      <!-- 4. Dynamic Value Field (Text Input / Date Input) -->
      <div style="flex: 1.5" class="mb-1">
        <!-- Input Tanggal jika valueType === 'DATE' -->
        <input
          v-if="condition.valueType === 'DATE'"
          type="date"
          class="input is-small"
          v-model="condition.value"
          :disabled="!condition.fieldId || isNullOperator(condition.operator)"
          @input="emitUpdate"
        />

        <!-- Input Text Default jika valueType === 'TEXT' -->
        <CompactField
          v-else
          label=""
          v-model="condition.value"
          :placeholder="getValuePlaceholder(condition.operator)"
          :disabled="!condition.fieldId || isNullOperator(condition.operator)"
          column-class=""
        />
      </div>

      <!-- Delete Button -->
      <div>
        <button
          class="button is-danger is-small is-light"
          @click="removeCondition(index)"
        >
          <span class="icon is-small"><i class="fas fa-trash"></i></span>
        </button>
      </div>
    </div>

    <div class="mt-3 is-flex is-align-items-center" style="gap: 8px">
      <button class="button is-small is-ghost" @click="addCondition">
        <span class="icon is-small"><i class="fas fa-plus"></i></span>
        <span>Add Condition</span>
      </button>

      <Button
        color="primary"
        size="small"
        icon-left="fas fa-filter"
        @click="applyFilters"
      >
        Apply Filters
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import Button from '@/components/~global/Button.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactField from '@/components/~global/CompactField.vue';
import FilterSelect from '@/components/~global/report/FilterSelect.vue';

interface Condition {
  fieldId: string | null;
  path: string | null;
  operator: string | null;
  valueType?: 'TEXT' | 'DATE'; // Penambahan property valueType
  value: any;
}

const props = defineProps<{
  dataSourceId: string;
  modelValue: Condition[];
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Condition[]): void;
  (e: 'apply'): void;
}>();

const valueTypeOptions = [
  { label: 'Text', value: 'TEXT' },
  { label: 'Date', value: 'DATE' },
];

const conditions = ref<Condition[]>(
  JSON.parse(JSON.stringify(props.modelValue)).map((c: Condition) => ({
    ...c,
    valueType: c.valueType || 'TEXT', // Default valueType ke 'TEXT' jika belum set
  }))
);

watch(
  () => props.modelValue,
  (newVal) => {
    if (JSON.stringify(newVal) !== JSON.stringify(conditions.value)) {
      conditions.value = JSON.parse(JSON.stringify(newVal)).map(
        (c: Condition) => ({
          ...c,
          valueType: c.valueType || 'TEXT',
        })
      );
    }
  },
  { deep: true }
);

const filterMetadataUrl = ref('');
watch(
  () => props.dataSourceId,
  (newId) => {
    if (newId) {
      filterMetadataUrl.value = `/api/hcadmin/reports/model-metadata/${newId}/filters`;
    }
  },
  { immediate: true }
);

const operatorOptions = [
  { label: 'Equals (=)', value: 'EQUALS' },
  { label: 'Not Equals (!=)', value: 'NOT_EQUALS' },
  { label: 'Contains (LIKE)', value: 'CONTAINS' },
  { label: 'Greater Than (>)', value: 'GT' },
  { label: 'Greater Than or Equal (>=)', value: 'GTE' },
  { label: 'Less Than (<)', value: 'LT' },
  { label: 'Less Than or Equal (<=)', value: 'LTE' },
  { label: 'In (IN)', value: 'IN' },
  { label: 'Not In (NOT IN)', value: 'NOT_IN' },
  { label: 'Is Null', value: 'IS_NULL' },
  { label: 'Is Not Null', value: 'IS_NOT_NULL' },
];

const addCondition = () => {
  conditions.value.push({
    fieldId: null,
    path: null,
    operator: null,
    valueType: 'TEXT',
    value: null,
  });
  emitUpdate();
};

const removeCondition = (index: number) => {
  conditions.value.splice(index, 1);
  emitUpdate();
};

const handleFieldChange = (index: number, fieldObj: any) => {
  if (fieldObj) {
    conditions.value[index].path = fieldObj.path || fieldObj.id;
    conditions.value[index].operator = null;
    conditions.value[index].value = null;

    // Otomatis deteksi jika metadata field menyediakan info type date/datetime
    if (fieldObj.dataType === 'DATE' || fieldObj.dataType === 'DATETIME') {
      conditions.value[index].valueType = 'DATE';
    } else {
      conditions.value[index].valueType = 'TEXT';
    }

    emitUpdate();
  }
};

const handleOperatorChange = (index: number) => {
  if (isNullOperator(conditions.value[index].operator)) {
    conditions.value[index].value = null;
  }
  emitUpdate();
};

const handleValueTypeChange = (index: number) => {
  conditions.value[index].value = null; // Reset value saat tipe input diganti
  emitUpdate();
};

const isNullOperator = (operator: string | null) => {
  return operator === 'IS_NULL' || operator === 'IS_NOT_NULL';
};

const getOperatorLabel = (operatorValue: string | null) => {
  const found = operatorOptions.find((opt) => opt.value === operatorValue);
  return found ? found.label : '';
};

const getValueTypeLabel = (typeValue: string | undefined) => {
  const found = valueTypeOptions.find((opt) => opt.value === typeValue);
  return found ? found.label : 'Text';
};

const getValuePlaceholder = (operator: string | null) => {
  if (operator === 'IN' || operator === 'NOT_IN') {
    return 'Value (pisahkan koma)...';
  }
  if (isNullOperator(operator)) {
    return 'Not required';
  }
  return 'Value...';
};

const emitUpdate = () => {
  emit('update:modelValue', conditions.value);
};

const applyFilters = () => {
  emitUpdate();
  emit('apply');
};
</script>
