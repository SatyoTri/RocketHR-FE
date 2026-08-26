<template>
  <div class="column" :class="columnClass">
    <div class="field compact-field">
      <label class="label compact-label">{{ label }}</label>

      <div class="control">
        <div class="compact-input read-only-box">
          <strong
            v-if="name"
            class="has-text-grey-dark employee-link"
            @click="goToEmployee"
          >
            {{ name }}
          </strong>

          <span v-if="date" class="has-text-grey">, {{ formattedDate }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const props = defineProps<{
  label: string;
  name?: string | null;
  date?: string | null | Date | number;
  columnClass?: string;
}>();

const router = useRouter();
// const employeeStore = useEmployeeStore();
const goToEmployee = async () => {
  //todo
  //   if (!props.name) return;
  //   //   const employee = await employeeStore.getByNip(props.nip);
  //   if (!employee?.id) return;
  router.push({
    name: 'employment-detail',
    // params: {
    //   id: employee.id,
    // },
  });
};

const formattedDate = computed(() => {
  if (!props.date) return '';
  const d = new Date(props.date);

  const dateString = d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return dateString.replace(/pukul/gi, '').replace(/\s+/g, ' ').trim();
});
</script>

<style scoped>
.compact-field {
  margin-bottom: 0.4rem;
}

.compact-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 0.25rem;
}

.compact-input {
  height: 32px;
  min-height: 32px;
  font-size: 0.8rem;
  padding: 0 0.65rem;
  border-radius: 4px;
}

.read-only-box {
  background-color: #f5f5f5;
  border: 1px solid #e8e8e8;
  display: flex;
  align-items: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.employee-link {
  text-decoration: underline;
  cursor: pointer;
}

.employee-link:hover {
  color: #3273dc !important;
}
</style>
