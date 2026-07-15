#!/usr/bin/env bash
# Continuous-learning checkpoint — fires right before the conversation is
# compacted (context about to be summarized and partly dropped).
echo "🧠 Continuous-learning checkpoint (context about to compact). Distill memory/DRAFT.md now, before context is lost:"
echo "• Open memory/DRAFT.md and process each line under '## Pending':"
echo "   – durable & new → write a one-fact memory/<slug>.md file (frontmatter + [[wikilinks]]) + its MEMORY.md line;"
echo "   – durable & already covered → update that memory in place (never duplicate);"
echo "   – contradicts an existing memory → fix/replace the old one;"
echo "   – transient → drop it."
echo "• Remove every line you processed from '## Pending' so it is not re-distilled."
echo "• A repeatable how-to → fold into the relevant skill, not a memory."
echo "Announce each promoted item as 'distilled: …' / 'updated: …' / 'pruned: …' (not 'noted:' — that verb is reserved for the Stop hook's real-time captures). Skip if the draft is empty."
