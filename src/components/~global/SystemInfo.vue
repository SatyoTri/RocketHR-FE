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
  font-size: var(--font-size-c1);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-900);
  margin-bottom: 0.25rem;
}

.compact-input {
  height: 32px;
  min-height: 32px;
  font-size: var(--font-size-b3);
  padding: 0 0.65rem;
  border-radius: var(--radius-control);
}

.read-only-box {
  background-color: var(--color-grey-50);
  border: 1px solid var(--color-grey-100);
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
  color: var(--color-blue-600) !important;
}
</style>
