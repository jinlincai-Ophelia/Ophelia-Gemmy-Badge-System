#!/usr/bin/env python3
"""
Fix the malformed Unicode characters in App.tsx by deleting lines 795-798
"""

input_file = '/tmp/sandbox/src/app/App.tsx'
output_file = '/tmp/sandbox/src/app/App.tsx.fixed'

# Read all lines
with open(input_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Keep lines 1-794 (index 0-793) and lines 799+ (index 798+)
# Skip lines 795-798 (index 794-797)
fixed_lines = lines[:794] + lines[798:]

# Write fixed version
with open(output_file, 'w', encoding='utf-8') as f:
    f.writelines(fixed_lines)

# Replace original
import shutil
shutil.move(output_file, input_file)

print(f"Fixed! Removed lines 795-798. Total lines: {len(lines)} -> {len(fixed_lines)}")
