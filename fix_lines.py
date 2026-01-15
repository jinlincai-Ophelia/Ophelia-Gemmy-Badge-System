#!/usr/bin/env python3
# Script to remove lines 795-798 from App.tsx

with open('/tmp/sandbox/src/app/App.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove lines 795-798 (indices 794-797 in 0-based indexing)
new_lines = lines[:794] + lines[798:]

with open('/tmp/sandbox/src/app/App.tsx', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f"Removed lines 795-798. New file has {len(new_lines)} lines.")
