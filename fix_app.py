#!/usr/bin/env python3
import sys

# Read the file
with open('/tmp/sandbox/src/app/App.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove lines 795-798 (indices 794-797 in 0-based indexing)
new_lines = lines[:794] + lines[798:]

# Write back
with open('/tmp/sandbox/src/app/App.tsx', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("Fixed! Removed lines 795-798.")
