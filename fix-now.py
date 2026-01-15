#!/usr/bin/env python3
import sys

# Read the entire file
with open('/tmp/sandbox/src/app/App.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total lines before: {len(lines)}")
print(f"Line 796 preview: {lines[795][:50] if len(lines) > 795 else 'N/A'}...")

# Remove lines 795-798 (indices 794-797)
fixed_lines = lines[:794] + lines[798:]

print(f"Total lines after: {len(fixed_lines)}")

# Write back
with open('/tmp/sandbox/src/app/App.tsx', 'w', encoding='utf-8') as f:
    f.writelines(fixed_lines)

print("✅ File fixed!")
