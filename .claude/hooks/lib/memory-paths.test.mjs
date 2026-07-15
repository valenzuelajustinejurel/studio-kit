import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { resolveMemoryDir } from './memory-paths.mjs';

function withEnv(overrides, fn) {
  const prev = {};
  for (const k of Object.keys(overrides)) prev[k] = process.env[k];
  try {
    for (const [k, v] of Object.entries(overrides)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    fn();
  } finally {
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test('resolveMemoryDir prefers CLAUDE_PROJECT_DIR + /memory (in-repo)', () => {
  withEnv({ CLAUDE_PROJECT_DIR: '/tmp/some-client-repo' }, () => {
    assert.equal(
      resolveMemoryDir({ cwd: '/tmp/somewhere-else' }),
      join('/tmp/some-client-repo', 'memory'),
    );
  });
});

test('resolveMemoryDir falls back to input.cwd when CLAUDE_PROJECT_DIR is unset', () => {
  withEnv({ CLAUDE_PROJECT_DIR: undefined }, () => {
    assert.equal(
      resolveMemoryDir({ cwd: '/tmp/other-client-repo' }),
      join('/tmp/other-client-repo', 'memory'),
    );
  });
});

test('resolveMemoryDir falls back to process.cwd() when nothing else is set', () => {
  withEnv({ CLAUDE_PROJECT_DIR: undefined }, () => {
    assert.equal(resolveMemoryDir({}), join(process.cwd(), 'memory'));
    assert.equal(resolveMemoryDir(undefined), join(process.cwd(), 'memory'));
  });
});

test('resolveMemoryDir ignores transcript_path — memory is in-repo, not external', () => {
  withEnv({ CLAUDE_PROJECT_DIR: '/tmp/some-client-repo' }, () => {
    assert.equal(
      resolveMemoryDir({ transcript_path: '/Users/x/.claude/projects/slug/abc.jsonl' }),
      join('/tmp/some-client-repo', 'memory'),
    );
  });
});
