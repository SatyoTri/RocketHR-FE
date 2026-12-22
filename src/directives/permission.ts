import type { Directive, DirectiveBinding } from 'vue';
import { useUserStore } from '@/stores/user/user-store';

type PermissionValue = string | string[] | undefined;

function evaluatePermission(binding: DirectiveBinding<PermissionValue>): boolean {
  const value = binding.value;
  if (!value || (Array.isArray(value) && value.length === 0)) {
    return true;
  }

  const userStore = useUserStore();
  if (Array.isArray(value)) {
    return binding.modifiers.all
      ? value.every((code) => userStore.hasPermission(code))
      : value.some((code) => userStore.hasPermission(code));
  }
  return userStore.hasPermission(value);
}

function applyVisibility(el: HTMLElement, binding: DirectiveBinding<PermissionValue>) {
  const allowed = evaluatePermission(binding);
  if (!allowed) {
    el.style.display = 'none';
    el.setAttribute('data-permission-hidden', 'true');
  } else if (el.getAttribute('data-permission-hidden') === 'true') {
    el.style.display = '';
    el.removeAttribute('data-permission-hidden');
  }
}

/**
 * Global Vue directive for Layer 2 Functional RBAC on any button or UI element.
 *
 * Usage:
 *   v-permission="'employee:profile:create'"
 *   v-permission="['security:data-scope:manage', 'security:rbac:manage']" (anyOf)
 *   v-permission.all="['payroll:run:read', 'payroll:run:approve']" (allOf)
 */
export const vPermission: Directive<HTMLElement, PermissionValue> = {
  mounted(el, binding) {
    applyVisibility(el, binding);
  },
  updated(el, binding) {
    applyVisibility(el, binding);
  },
};
