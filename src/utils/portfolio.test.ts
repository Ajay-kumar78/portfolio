import test from 'node:test';
import assert from 'node:assert/strict';
import {
  duplicateForInfiniteTrack,
  filterProjects,
  getVisibleProjects,
  hasEmailJsConfig,
  resolveInitialTheme,
  validateContactForm,
  type ProjectCategory,
} from './portfolio.ts';

test('resolveInitialTheme defaults to light and respects stored values', () => {
  assert.equal(resolveInitialTheme(null), 'light');
  assert.equal(resolveInitialTheme('invalid'), 'light');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(resolveInitialTheme('dark'), 'dark');
});

test('filterProjects returns all items or filters by exact category', () => {
  const sample: Array<{ id: string; category: ProjectCategory }> = [
    { id: '1', category: 'Web Development' },
    { id: '2', category: 'Automation' },
    { id: '3', category: 'Web Applications' },
  ];

  assert.equal(filterProjects(sample, 'All').length, 3);
  assert.deepEqual(
    filterProjects(sample, 'Automation').map((item) => item.id),
    ['2']
  );
  assert.deepEqual(filterProjects(sample, 'UI/UX Design'), []);
  assert.deepEqual(filterProjects([], 'All'), []);
});

test('getVisibleProjects limits to first 3 when collapsed and returns all when expanded', () => {
  const sample = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(getVisibleProjects(sample, false, 3), [1, 2, 3]);
  assert.deepEqual(getVisibleProjects(sample, true, 3), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(getVisibleProjects([1, 2], false, 3), [1, 2]);
});

test('validateContactForm validates required fields and email format', () => {
  const emptyErrors = validateContactForm({
    fullName: '',
    email: '',
    service: '',
    message: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.message);

  const invalidEmailErrors = validateContactForm({
    fullName: 'Ajay',
    email: 'not-an-email',
    service: 'Full Stack Web Development',
    message: 'Need a scalable web app built.',
  });
  assert.equal(invalidEmailErrors.fullName, undefined);
  assert.ok(invalidEmailErrors.email);
  assert.equal(invalidEmailErrors.message, undefined);

  const validErrors = validateContactForm({
    fullName: 'Rahul Sharma',
    email: 'rahul@example.com',
    service: 'Full Stack Web Development',
    message: 'Looking to build a custom SaaS dashboard for our team.',
  });
  assert.deepEqual(validErrors, {});
});

test('hasEmailJsConfig rejects empty and placeholder values', () => {
  assert.equal(hasEmailJsConfig({}), false);
  assert.equal(
    hasEmailJsConfig({
      serviceId: 'your_emailjs_service_id',
      templateId: 'template_123',
      publicKey: 'key_123',
    }),
    false
  );
  assert.equal(
    hasEmailJsConfig({
      serviceId: 'service_abc',
      templateId: 'template_xyz',
      publicKey: 'pub_123',
    }),
    true
  );
});

test('duplicateForInfiniteTrack handles empty and populated arrays', () => {
  assert.deepEqual(duplicateForInfiniteTrack([]), []);
  assert.deepEqual(duplicateForInfiniteTrack(['React', 'Node']), [
    'React',
    'Node',
    'React',
    'Node',
  ]);
});
