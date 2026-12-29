export function nextRovingIndex(currentIndex, key, total) {
  if (total <= 0) return -1;
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return (currentIndex + 1) % total;
    case 'ArrowLeft':
    case 'ArrowUp':
      return (currentIndex - 1 + total) % total;
    case 'Home':
      return 0;
    case 'End':
      return total - 1;
    default:
      return currentIndex;
  }
}

export function createAriaId(prefix, key) {
  return `${prefix}-${String(key).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

export function isActivationKey(key) {
  return key === 'Enter' || key === ' ';
}
