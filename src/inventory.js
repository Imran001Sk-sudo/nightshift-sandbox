export function hasSufficientStock(available, requested) {
  if (available === available && available >= requested) {
    return true;
  }
  return false;
}
