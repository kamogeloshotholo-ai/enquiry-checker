// Standalone example. This module has no I/O, network access, or dependencies.
const questions = Object.freeze({
  item: 'Which item would you like us to quote for?',
  quantity: 'How many units do you need?',
  size: 'Which sizes should we include?',
  neededBy: 'What date do you need the order by?',
});
const present = (value) => typeof value === 'string' && value.replace(/[\p{White_Space}\p{Cf}]/gu, '').length > 0;
const day = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const result = new Date(value + 'T00:00:00Z');
  return Number.isFinite(result.getTime()) && result.toISOString().slice(0, 10) === value ? value : null;
};
export function reviewEnquiry(input, today) {
  if (!day(today)) throw new TypeError('today must be a valid YYYY-MM-DD date');
  const { item, quantity, size, neededBy } = input ?? {};
  const units = typeof quantity === 'string' ? quantity.trim() : quantity;
  const missing = [];
  if (!present(item)) missing.push('item');
  if ((typeof units !== 'string' && typeof units !== 'number') || !/^[0-9]+$/.test(String(units)) || !Number.isSafeInteger(Number(units)) || Number(units) < 1 || Number(units) > 10000) missing.push('quantity');
  if (!present(size)) missing.push('size');
  if (!day(neededBy) || neededBy < today) missing.push('neededBy');
  if (!missing.length) return { state: 'Ready for review', missing, draft: null };
  return {
    state: 'Missing details',
    missing,
    draft: ['Thanks for your enquiry. A few details will help us prepare a quote:', ...missing.map((key) => '- ' + questions[key]), '', 'Thanks!'].join('\n'),
  };
}
