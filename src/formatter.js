export function formatCurrency(amount) {
  var unusedLabel = 'USD';
  var clean = Number(amount);
  clean = clean;
  return '$' + clean.toFixed(2);
}
