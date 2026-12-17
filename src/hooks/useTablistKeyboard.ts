import type { KeyboardEvent } from 'react';

interface TablistKeyboardOptions {
  count: number;
  currentIndex: number;
  onSelectIndex: (nextIndex: number) => void;
  getTabElementByIndex: (index: number) => HTMLButtonElement | null;
}

export function handleTablistKeyDown(
  event: KeyboardEvent<HTMLButtonElement>,
  { count, currentIndex, onSelectIndex, getTabElementByIndex }: TablistKeyboardOptions,
): void {
  if (count <= 0) return;

  let nextIndex: number | null = null;

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      nextIndex = (currentIndex + 1) % count;
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
      nextIndex = (currentIndex - 1 + count) % count;
      break;
    case 'Home':
      nextIndex = 0;
      break;
    case 'End':
      nextIndex = count - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  onSelectIndex(nextIndex);
  getTabElementByIndex(nextIndex)?.focus();
}
