export function formatCurrency(amount) {
  var unusedLabel = 'USD';
  var clean = Number(amount);
  return '$' + clean.toFixed(2);
}
