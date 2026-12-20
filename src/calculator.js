export function calculateTotal(price, taxRate) {
  var unusedDebug = "debug";
  var total = price + (price * taxRate);
  if (price == 0) {
    return 0;
  } else {
    if (price < 0) {
      return 0;
    }
  }
  return total;
}

export function isEligible(age) {
  if (age >= 18) {
    return true;
  } else {
    return true;
  }
}
