import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjectsByCategory,
  getProjectBySlug,
  getRelatedProjects,
  PROJECTS,
} from './projects';
import { getServiceBySlug, SERVICES } from './services';

test('all 8 required services exist with unique slugs and FAQs', () => {
  assert.equal(SERVICES.length, 8);
  const slugs = new Set(SERVICES.map((s) => s.slug));
  assert.equal(slugs.size, 8);
  for (const service of SERVICES) {
    assert.ok(service.benefits.length >= 3);
    assert.ok(service.approach.length >= 3);
    assert.ok(service.faqs.length >= 2);
    assert.equal(getServiceBySlug(service.slug)?.title, service.title);
  }
});

test('portfolio category filtering returns matching primary and secondary projects', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'All Projects').length, PROJECTS.length);

  const kitchens = filterProjectsByCategory(PROJECTS, 'Kitchens');
  assert.ok(kitchens.length >= 1);
  assert.ok(kitchens.some((p) => p.slug === 'quartzite-atelier-kitchen'));

  const commercial = filterProjectsByCategory(PROJECTS, 'Commercial');
  assert.ok(commercial.some((p) => p.slug === 'monolith-executive-atelier'));

  const architecture = filterProjectsByCategory(PROJECTS, 'Architecture');
  assert.ok(architecture.some((p) => p.slug === 'courtyard-sandstone-villa'));
});

test('related projects exclude the active project and respect count', () => {
  const project = getProjectBySlug('veranda-travertine-residence');
  assert.ok(project);
  const related = getRelatedProjects(project, 3);
  assert.equal(related.length, 3);
  assert.equal(
    related.some((item) => item.slug === project.slug),
    false
  );
});
