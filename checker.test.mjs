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
