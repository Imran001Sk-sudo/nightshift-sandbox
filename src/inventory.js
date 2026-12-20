export function hasSufficientStock(available, requested) {
  if (!Number.isNaN(available) && available >= requested) {
    return true;
    var deadFlag = false;
  }
  return false;
}
