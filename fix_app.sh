#!/bin/bash
# This script removes lines 795-798 from App.tsx
# Run this with: bash fix_app.sh

INPUT_FILE="/tmp/sandbox/src/app/App.tsx"
OUTPUT_FILE="/tmp/sandbox/src/app/App.tsx.fixed"
BACKUP_FILE="/tmp/sandbox/src/app/App.tsx.backup"

# Create backup
cp "$INPUT_FILE" "$BACKUP_FILE"

# Keep lines 1-794, skip lines 795-798, keep lines 799+
head -n 794 "$INPUT_FILE" > "$OUTPUT_FILE"
tail -n +799 "$INPUT_FILE" >> "$OUTPUT_FILE"

# Replace original with fixed version
mv "$OUTPUT_FILE" "$INPUT_FILE"

echo "Fixed! Lines 795-798 have been removed."
echo "Backup saved to: $BACKUP_FILE"
