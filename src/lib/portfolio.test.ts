import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { PROJECTS } from '../data/projects.ts';
import { CERTIFICATES } from '../data/certificates.ts';
import { PROFILE } from '../data/profile.ts';
import { validateContactForm } from './validation.ts';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const PROJECTS_DIR = path.join(PUBLIC_DIR, 'projects');

test('validateContactForm accepts valid payload and rejects invalid fields', () => {
  const valid = validateContactForm({
    name: 'Budi Santoso',
    email: 'budi@example.com',
    subject: 'Diskusi proyek web',
    message: 'Halo Jeremy, saya mau ngobrol soal pembuatan website sederhana.',
  });
  assert.equal(valid.success, true);

  const invalid = validateContactForm({
    name: 'A',
    email: 'bukan-email',
    subject: 'Hi',
    message: 'pendek',
  });
  assert.equal(invalid.success, false);
  assert.ok(invalid.fieldErrors.name);
  assert.ok(invalid.fieldErrors.email);
  assert.ok(invalid.fieldErrors.subject);
  assert.ok(invalid.fieldErrors.message);
});

test('all projects have unique ids, real HTTPS links, and existing images', () => {
  const ids = new Set<string>();
  for (const project of PROJECTS) {
    assert.ok(!ids.has(project.id), `Duplicate project id: ${project.id}`);
    ids.add(project.id);
    assert.ok(project.links.length > 0, `Project ${project.id} has no links`);
    for (const link of project.links) {
      assert.notEqual(link.url, '#', `Dead placeholder link in ${project.id}`);
      assert.ok(link.url.startsWith('https://'), `Non-HTTPS link in ${project.id}: ${link.url}`);
    }
    if (project.image) {
      const fullPath = path.join(PUBLIC_DIR, project.image.replace(/^\//, ''));
      assert.ok(existsSync(fullPath), `Missing image asset for ${project.id}: ${fullPath}`);
    }
  }
});

test('all certificates have unique ids, Indonesian categories, and existing preview images', () => {
  const allowed = new Set(['Industri', 'Sertifikat', 'Prestasi']);
  const ids = new Set<string>();
  for (const cert of CERTIFICATES) {
    assert.ok(!ids.has(cert.id), `Duplicate certificate id: ${cert.id}`);
    ids.add(cert.id);
    assert.ok(allowed.has(cert.category), `Unexpected non-Indonesian category: ${cert.category}`);
    const fullPath = path.join(PUBLIC_DIR, cert.image.replace(/^\//, ''));
    assert.ok(existsSync(fullPath), `Missing certificate image for ${cert.id}: ${fullPath}`);
  }
});

test('og-image exists and profile portrait/bass images are valid local files', () => {
  assert.ok(existsSync(path.join(PUBLIC_DIR, 'og-image.png')), 'Missing public/og-image.png');
  for (const asset of [PROFILE.portrait, PROFILE.signature, PROFILE.bassPhoto]) {
    assert.ok(existsSync(path.join(PUBLIC_DIR, asset.replace(/^\//, ''))), `Missing ${asset}`);
  }
});

test('no stale low-res or unused duplicate asset files remain in public/projects', () => {
  const files = readdirSync(PROJECTS_DIR);
  for (const forbidden of ['SertiP.jpeg', 'Jeremy_nametag.jpg', 'profile.png', 'profile-desk.jpg']) {
    assert.ok(!files.includes(forbidden), `Forbidden stale asset still present: ${forbidden}`);
  }
});
