import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { reviewEnquiry } from './checker.mjs';

// Exercise the actual inline controller with simulated form events.
// This is not a real browser or layout test.
test('editing input invalidates a previous review until checked again', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^\s*import[^\n]+\n/, '');
  const form = new EventTarget();
  const fields = { item: 'Fictional banner', quantity: '20', size: 'A3', neededBy: '2099-01-01' };
  const result = {
    children: [],
    replaceChildren() { this.children = []; },
    append(node) { this.children.push(node); },
    get text() { return this.children.map(node => node.textContent).join(' '); },
  };
  const elements = { '#enquiry': form, '#result': result, '#sample': new EventTarget() };
  const document = {
    querySelector(selector) { return elements[selector]; },
    createElement() { return { textContent: '' }; },
  };
  class SimulatedFormData {
    *[Symbol.iterator]() { yield* Object.entries(fields); }
  }
  runInNewContext(script, { document, FormData: SimulatedFormData, reviewEnquiry, Date });
  form.dispatchEvent(new Event('submit', { cancelable: true }));
  assert.match(result.text, /Ready for review/);
  fields.quantity = '0';
  form.dispatchEvent(new Event('input'));
  assert.doesNotMatch(result.text, /Ready for review/);
  assert.match(result.text, /Check again/i);
  form.dispatchEvent(new Event('submit', { cancelable: true }));
  assert.match(result.text, /Missing details/);
  form.dispatchEvent(new Event('reset'));
  assert.match(result.text, /No enquiry checked yet/);
});
