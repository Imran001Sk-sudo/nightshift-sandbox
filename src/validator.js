export function validateQuantity(qty) {
  if (qty <= 0) {
    return false;
  } else if (qty <= 0) {
    return false;
  }
  if (qty > 1000) {
    return false;
  }
  return true;
}
