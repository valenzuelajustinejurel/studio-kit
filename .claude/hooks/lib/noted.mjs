// Pure text helpers for the working-memory draft. No I/O — fully unit-testable.

const NOTED_RE = /^noted:\s*(.+?)\s*$/i;
const PENDING_HEADER = '## Pending';

export function extractNotedLines(text) {
  if (!text || typeof text !== 'string') return [];
  const out = [];
  for (const raw of text.split(/\r?\n/)) {
    const m = raw.trim().match(NOTED_RE);
    if (m) out.push(m[1].trim());
  }
  return out;
}

export function extractLastAssistantText(jsonl) {
  if (!jsonl || typeof jsonl !== 'string') return '';
  const lines = jsonl.split(/\r?\n/).filter((l) => l.trim().length);
  for (let i = lines.length - 1; i >= 0; i--) {
    let obj;
    try { obj = JSON.parse(lines[i]); } catch { continue; }
    const msg = obj.message || obj;
    const isAssistant = obj.type === 'assistant' || msg.role === 'assistant';
    if (!isAssistant) continue;
    const content = msg.content;
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) {
      return content
        .filter((p) => p && p.type === 'text' && typeof p.text === 'string')
        .map((p) => p.text)
        .join('\n');
    }
  }
  return '';
}

export function formatPendingEntry(fact, dateStr) {
  return `- [${dateStr}] ${fact}`;
}

export function defaultDraft() {
  return [
    '# Working Memory — Draft',
    '',
    'Auto-captured `noted:` lines awaiting distillation into permanent memory.',
    'Written by `harvest-noted.mjs` (append) and cleared by `/learn` (distill).',
    'Do not hand-curate — edit memory files directly instead.',
    '',
    PENDING_HEADER,
    '',
  ].join('\n');
}

export function appendPending(draftContent, entries) {
  const content = draftContent && draftContent.trim().length ? draftContent : defaultDraft();
  const existing = new Set(
    content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  );
  const fresh = entries.filter((e) => !existing.has(e.trim()));
  if (!fresh.length) return content;
  // Appends at end-of-file, which assumes `## Pending` is the last section of
  // DRAFT.md (it is). If a `## Recently distilled` tail is ever added below it,
  // switch to inserting under the Pending header so surface-draft still sees new items.
  const sep = content.endsWith('\n') ? '' : '\n';
  return content + sep + fresh.join('\n') + '\n';
}
