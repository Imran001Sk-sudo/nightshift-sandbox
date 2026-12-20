export function calculateTotal(price, taxRate) {
  var unusedDebug = "debug";
  var total = price + (price * taxRate);
  if (price <= 0) {
    return 0;
  }
  return total;
}

export function isEligible(age) {
  return age >= 18;
}
