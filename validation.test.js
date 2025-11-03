import { validateBugInput } from '../utils/validation.js';

test('returns error when title is missing', () => {
  const result = validateBugInput({});
  expect(result.valid).toBe(false);
});

test('returns valid when title is present', () => {
  const result = validateBugInput({ title: 'Sample bug' });
  expect(result.valid).toBe(true);
});
