// Pure resolver for the memory folder. No I/O.
//
// Unlike the workspace this engine was ported from — which keeps memory in an
// external Claude Code data dir keyed off the transcript path — studio-kit
// stores memory IN the client repo at `memory/`, alongside `MEMORY.md`. So
// resolution is a straight project-root join, not a transcript-path lookup.
//
// CLAUDE_PROJECT_DIR is the env var Claude Code sets for hook subprocesses and
// is the primary source. `input.cwd` (present on most hook payloads) and
// `process.cwd()` are fallbacks for environments where it isn't set — hooks in
// this repo are invoked with cwd already at the project root (see
// .claude/settings.json), so the plain cwd fallback is safe. No OS-specific
// path assumptions, so this stays cross-platform.
import { join } from 'node:path';

export function resolveMemoryDir(input) {
  const root = process.env.CLAUDE_PROJECT_DIR
    || (input && typeof input.cwd === 'string' && input.cwd)
    || process.cwd();
  return join(root, 'memory');
}
