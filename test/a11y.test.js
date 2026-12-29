import test from 'node:test';
import assert from 'node:assert/strict';
import { nextRovingIndex, createAriaId, isActivationKey } from '../src/a11y.js';

test('nextRovingIndex wraps cleanly for keyboard navigation', () => {
  assert.equal(nextRovingIndex(2, 'ArrowRight', 3), 0);
  assert.equal(nextRovingIndex(0, 'ArrowLeft', 3), 2);
  assert.equal(nextRovingIndex(1, 'Home', 3), 0);
  assert.equal(nextRovingIndex(1, 'End', 3), 2);
});

test('createAriaId and isActivationKey behave predictably', () => {
  assert.equal(createAriaId('tab', 'Project Details!'), 'tab-project-details-');
  assert.equal(isActivationKey('Enter'), true);
  assert.equal(isActivationKey(' '), true);
  assert.equal(isActivationKey('Escape'), false);
});
