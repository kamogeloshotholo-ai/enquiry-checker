import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewEnquiry } from './checker.mjs';

const complete = { item: 'Branded T-shirts', quantity: '20', size: 'Mixed adult sizes', neededBy: '2027-02-19' };
const today = '2027-02-01';
test('complete fictional request is ready for staff review', () => {
  assert.deepEqual(reviewEnquiry(complete, today), { state: 'Ready for review', missing: [], draft: null });
});
test('missing details produce one draft with only the relevant questions', () => {
  const r = reviewEnquiry({ ...complete, quantity: '', neededBy: '' }, today);
  assert.deepEqual(r.missing, ['quantity', 'neededBy']);
  assert.equal(r.state, 'Missing details');
  assert.match(r.draft, /How many units/);
  assert.match(r.draft, /What date/);
  assert.doesNotMatch(r.draft, /Which sizes|Which item/);
});
for (const quantity of ['0', '-2', '1.5', '1e3', 'NaN', '10001']) {
  test('rejects invalid quantity ' + quantity, () => {
    assert.deepEqual(reviewEnquiry({ ...complete, quantity }, today).missing, ['quantity']);
  });
}
for (const neededBy of ['2027-02-30', '2027-1-31', '2027-01-31']) {
  test('rejects impossible, nonstandard or past date ' + neededBy, () => {
    assert.deepEqual(reviewEnquiry({ ...complete, neededBy }, today).missing, ['neededBy']);
  });
}
test('never echoes customer-supplied text into a reply', () => {
  const r = reviewEnquiry({ ...complete, item: 'PRIVATE-MARKER', size: '  ' }, today);
  assert.deepEqual(r.missing, ['size']);
  assert.doesNotMatch(r.draft, /PRIVATE-MARKER/);
});

for (const quantity of [[20], { toString: () => '20' }, true, null, undefined]) {
  test('non-scalar quantity is not accepted: ' + (Array.isArray(quantity) ? 'array' : typeof quantity), () => {
    assert.deepEqual(reviewEnquiry({ ...complete, quantity }, today).missing, ['quantity']);
  });
}
for (const quantity of [1, ' 20 ', 10000]) {
  test('accepts valid quantity boundary or trimmed input ' + quantity, () => {
    assert.equal(reviewEnquiry({ ...complete, quantity }, today).state, 'Ready for review');
  });
}
test('empty enquiry reports all four required fields in order', () => {
  assert.deepEqual(reviewEnquiry(null, today).missing, ['item', 'quantity', 'size', 'neededBy']);
});
test('valid leap day is accepted', () => {
  assert.equal(reviewEnquiry({ ...complete, neededBy: '2028-02-29' }, '2028-02-29').state, 'Ready for review');
});
test('invalid reference date fails explicitly', () => {
  assert.throws(() => reviewEnquiry(complete, '2027-02-30'), TypeError);
});

test('invisible-only item and size do not count as details', () => {
  assert.deepEqual(reviewEnquiry({ ...complete, item: '\u200b\u200d', size: '\u2060\u00a0' }, today).missing, ['item', 'size']);
});
test('legitimate multilingual text containing a formatting character is accepted', () => {
  assert.equal(reviewEnquiry({ ...complete, item: 'T\u200d-shirts', size: 'XL' }, today).state, 'Ready for review');
});
