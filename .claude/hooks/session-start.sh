#!/usr/bin/env bash
# Orientation reminder + self-rearming weekly garden prompt.
echo "Run /start to orient. Read CLAUDE.md + memory/MEMORY.md first."
stamp=".claude/.last-garden"
if [ ! -f "$stamp" ] || [ -n "$(find "$stamp" -mtime +7 2>/dev/null)" ]; then
  echo "It's been ≥7 days since the last garden pass — run /learn garden to prune memory."
fi
