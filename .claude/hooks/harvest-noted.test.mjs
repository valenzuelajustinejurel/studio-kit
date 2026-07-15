import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'harvest-noted.mjs');

// studio-kit resolves memory/ off CLAUDE_PROJECT_DIR (in-repo), not off the
// transcript path — so tests point CLAUDE_PROJECT_DIR at the temp "repo" and
// keep the transcript file elsewhere, to prove the two are independent.
function run(stdinObj, projectDir) {
  return execFileSync('node', [SCRIPT], {
    input: JSON.stringify(stdinObj),
    encoding: 'utf8',
    env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir },
  });
}

test('harvest appends line-initial noted: captures to DRAFT.md', () => {
  const proj = mkdtempSync(join(tmpdir(), 'hn-repo-'));
  const transcriptDir = mkdtempSync(join(tmpdir(), 'hn-transcript-'));
  const transcript = join(transcriptDir, 'sess.jsonl');
  writeFileSync(transcript, [
    JSON.stringify({ type: 'user', message: { role: 'user', content: 'hi' } }),
    JSON.stringify({ type: 'assistant', message: { role: 'assistant', content: [
      { type: 'text', text: 'Summary line.' },
      { type: 'text', text: 'noted: fact one ‹type:feedback›' },
    ] } }),
  ].join('\n'));

  run({ transcript_path: transcript }, proj);

  const draft = join(proj, 'memory', 'DRAFT.md');
  assert.ok(existsSync(draft), 'DRAFT.md created under CLAUDE_PROJECT_DIR/memory');
  const body = readFileSync(draft, 'utf8');
  assert.match(body, /## Pending/);
  assert.match(body, /fact one ‹type:feedback›/);

  // Idempotent: same transcript again → no duplicate.
  run({ transcript_path: transcript }, proj);
  const body2 = readFileSync(draft, 'utf8');
  assert.equal((body2.match(/fact one/g) || []).length, 1);
});

test('harvest is a no-op when there are no captures', () => {
  const proj = mkdtempSync(join(tmpdir(), 'hn-repo-'));
  const transcriptDir = mkdtempSync(join(tmpdir(), 'hn-transcript-'));
  const transcript = join(transcriptDir, 'sess.jsonl');
  writeFileSync(transcript, JSON.stringify({
    type: 'assistant', message: { role: 'assistant', content: 'nothing to capture' },
  }));
  run({ transcript_path: transcript }, proj);
  assert.equal(existsSync(join(proj, 'memory', 'DRAFT.md')), false);
});

test('harvest fails open on bad stdin', () => {
  const out = execFileSync('node', [SCRIPT], { input: 'not json', encoding: 'utf8' });
  assert.equal(out, '');
});

test('harvest fails open on null stdin (valid JSON, not an object)', () => {
  const out = execFileSync('node', [SCRIPT], { input: 'null', encoding: 'utf8' });
  assert.equal(out, '');
});
