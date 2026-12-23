import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type Ref,
} from 'vue';

export function useDropdownMenuPosition(
  triggerRef: Ref<HTMLElement | null>,
  isOpen: Ref<boolean>,
  reservedHeight: () => number = () => 8
) {
  const menuRef = ref<HTMLElement | null>(null);
  const menuStyle = ref<Record<string, string>>({});
  const optionsMaxHeight = ref('250px');

  const updatePosition = () => {
    const trigger = triggerRef.value;
    if (!trigger || !isOpen.value) return;

    const rect = trigger.getBoundingClientRect();
    const viewportPadding = 8;
    const gap = 4;
    const desiredMenuHeight = 320;
    const spaceBelow = window.innerHeight - rect.bottom - viewportPadding - gap;
    const spaceAbove = rect.top - viewportPadding - gap;
    const openAbove =
      spaceBelow < Math.min(desiredMenuHeight, 180) &&
      spaceAbove > spaceBelow;
    const availableHeight = Math.max(
      0,
      Math.min(desiredMenuHeight, openAbove ? spaceAbove : spaceBelow)
    );
    const width = Math.min(rect.width, window.innerWidth - viewportPadding * 2);
    const left = Math.min(
      Math.max(viewportPadding, rect.left),
      window.innerWidth - width - viewportPadding
    );

    menuStyle.value = {
      position: 'fixed',
      zIndex: '99999',
      top: openAbove ? 'auto' : `${rect.bottom + gap}px`,
      bottom: openAbove
        ? `${window.innerHeight - rect.top + gap}px`
        : 'auto',
      left: `${left}px`,
      width: `${width}px`,
      maxHeight: `${availableHeight}px`,
    };
    optionsMaxHeight.value = `${Math.max(
      0,
      availableHeight - reservedHeight()
    )}px`;
  };

  watch(isOpen, async (open) => {
    if (open) {
      await nextTick();
      updatePosition();
    }
  });

  onMounted(() => {
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('resize', updatePosition);
    window.removeEventListener('scroll', updatePosition, true);
  });

  return {
    menuRef,
    menuStyle,
    optionsMaxHeight,
    updatePosition,
  };
}
