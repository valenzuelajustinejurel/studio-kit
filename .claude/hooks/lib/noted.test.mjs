import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  extractNotedLines, extractLastAssistantText, formatPendingEntry,
  defaultDraft, appendPending,
} from './noted.mjs';

test('extractNotedLines takes only line-initial noted: lines', () => {
  const text = [
    'Here is a summary.',
    'noted: the client prefers decisive answers ‹type:feedback›',
    'I have noted: this is prose, not a capture',
    'NOTED: case-insensitive works ‹type:user›',
    '   noted: leading whitespace trimmed',
  ].join('\n');
  assert.deepEqual(extractNotedLines(text), [
    'the client prefers decisive answers ‹type:feedback›',
    'case-insensitive works ‹type:user›',
    'leading whitespace trimmed',
  ]);
});

test('extractNotedLines returns [] for empty/non-string', () => {
  assert.deepEqual(extractNotedLines(''), []);
  assert.deepEqual(extractNotedLines(null), []);
});

test('extractLastAssistantText reads the last assistant message (array content)', () => {
  const jsonl = [
    JSON.stringify({ type: 'user', message: { role: 'user', content: 'hi' } }),
    JSON.stringify({ type: 'assistant', message: { role: 'assistant', content: [
      { type: 'text', text: 'first line' }, { type: 'text', text: 'noted: fact one' },
    ] } }),
    JSON.stringify({ type: 'assistant', message: { role: 'assistant', content: [
      { type: 'text', text: 'noted: fact two ‹type:project›' },
    ] } }),
  ].join('\n');
  assert.equal(extractLastAssistantText(jsonl), 'noted: fact two ‹type:project›');
});

test('extractLastAssistantText handles string content and blank lines', () => {
  const jsonl = [
    '',
    JSON.stringify({ type: 'assistant', message: { role: 'assistant', content: 'plain string' } }),
    '',
  ].join('\n');
  assert.equal(extractLastAssistantText(jsonl), 'plain string');
});

test('formatPendingEntry formats a dated bullet', () => {
  assert.equal(formatPendingEntry('a fact', '2026-07-15'), '- [2026-07-15] a fact');
});

test('appendPending appends under Pending and dedupes exact lines', () => {
  const base = defaultDraft();
  const once = appendPending(base, ['- [2026-07-15] fact A']);
  assert.match(once, /## Pending[\s\S]*- \[2026-07-15\] fact A/);
  const twice = appendPending(once, ['- [2026-07-15] fact A', '- [2026-07-15] fact B']);
  assert.equal((twice.match(/fact A/g) || []).length, 1); // no duplicate
  assert.match(twice, /- \[2026-07-15\] fact B/);
});

test('appendPending seeds a draft when given empty content', () => {
  const out = appendPending('', ['- [2026-07-15] fact C']);
  assert.match(out, /## Pending/);
  assert.match(out, /fact C/);
});
