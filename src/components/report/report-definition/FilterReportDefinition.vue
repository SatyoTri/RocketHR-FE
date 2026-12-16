<template>
  <div class="box mb-3">
    <div class="is-flex is-justify-content-space-between is-align-items-center">
      <h2 class="title is-6 mb-0">Dynamic Filters</h2>

      <slot name="actions"></slot>
    </div>

    <div
      v-for="(condition, index) in conditions"
      :key="index"
      class="is-flex is-align-items-center mb-2"
      style="gap: 12px"
    >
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
          :initial-label="getDisplayLabel(condition)"
        />
      </div>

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

      <div style="flex: 1.5" class="mb-1">
        <DatePicker
          v-if="condition.valueType === 'DATE'"
          label=""
          v-model="condition.value"
          :disabled="!condition.fieldId || isNullOperator(condition.operator)"
          @input="emitUpdate"
        />

        <CompactField
          v-else
          label=""
          v-model="condition.value"
          :placeholder="getValuePlaceholder(condition.operator)"
          :disabled="!condition.fieldId || isNullOperator(condition.operator)"
          column-class=""
        />
      </div>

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
        :icon-left-component="Filter"
        @click="applyFilters"
      >
        Apply Filters
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Filter } from '@iconoir/vue';
import Button from '@/components/~global/Button.vue';
import Dropdown from '@/components/~global/Dropdown.vue';
import CompactField from '@/components/~global/CompactField.vue';
import FilterSelect from '@/components/~global/report/FilterSelect.vue';
import DatePicker from '@/components/~global/DatePicker.vue';

interface Condition {
  fieldId: string | null;
  path: string | null;
  label?: string | null;
  operator: string | null;
  valueType?: 'TEXT' | 'DATE';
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

const getDisplayLabel = (c: Condition) => {
  if (c.label) return c.label;

  const rawText = c.path || c.fieldId;
  if (!rawText) return 'Select field...';

  const fieldName = rawText.split('.').pop() || rawText;

  const formattedName = fieldName.replace(/([a-z])([A-Z])/g, '$1 $2');

  return formattedName.charAt(0).toUpperCase() + formattedName.slice(1);
};

const detectValueType = (c: Condition): 'TEXT' | 'DATE' => {
  if (c.valueType === 'DATE' || c.valueType === 'TEXT') {
    return c.valueType;
  }

  if (typeof c.value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c.value)) {
    return 'DATE';
  }

  if (typeof c.value === 'number' && c.value > 100000000000) {
    return 'DATE';
  }

  const fieldLower = c.fieldId?.toLowerCase() || '';
  const pathLower = c.path?.toLowerCase() || '';
  if (fieldLower.includes('date') || pathLower.includes('date')) {
    return 'DATE';
  }

  return 'TEXT';
};

const conditions = ref<Condition[]>(
  JSON.parse(JSON.stringify(props.modelValue)).map((c: Condition) => ({
    ...c,
    valueType: detectValueType(c),
  }))
);

watch(
  () => props.modelValue,
  (newVal) => {
    if (JSON.stringify(newVal) !== JSON.stringify(conditions.value)) {
      conditions.value = JSON.parse(JSON.stringify(newVal)).map(
        (c: Condition) => ({
          ...c,
          valueType: detectValueType(c),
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
    label: null,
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
    conditions.value[index].label = fieldObj.label;
    conditions.value[index].operator = null;
    conditions.value[index].value = null;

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
  conditions.value[index].value = null;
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
