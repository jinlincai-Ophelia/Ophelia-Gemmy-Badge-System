#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'app', 'App.tsx');

try {
  console.log('Reading App.tsx...');
  const content = fs.readFileSync(appPath, 'utf-8');
  const lines = content.split('\n');
  
  console.log(`Total lines: ${lines.length}`);
  
  // Find the corrupt line with """
  let corruptIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('AI 辅助洞察') && lines[i].includes('"""')) {
      corruptIndex = i;
      console.log(`Found corruption at line ${i + 1}: ${lines[i].substring(0, 80)}...`);
      break;
    }
  }
  
  if (corruptIndex === -1) {
    console.log('✓ No corruption found!');
    process.exit(0);
  }
  
  // Remove the corrupt entry (should be 4 lines: {, title line, c3 line, })
  // Find the opening { before corruptIndex
  let startIndex = corruptIndex;
  while (startIndex > 0 && !lines[startIndex - 1].trim().endsWith('},')) {
    startIndex--;
  }
  
  // Find the closing } after corruptIndex
  let endIndex = corruptIndex;
  while (endIndex < lines.length && lines[endIndex].trim() !== '},') {
    endIndex++;
  }
  endIndex++; // Include the closing },
  
  console.log(`Removing lines ${startIndex + 1} to ${endIndex + 1}`);
  console.log('Lines to remove:');
  for (let i = startIndex; i < endIndex && i < lines.length; i++) {
    console.log(`  ${i + 1}: ${lines[i]}`);
  }
  
  // Create fixed content
  const fixed = [
    ...lines.slice(0, startIndex),
    ...lines.slice(endIndex)
  ];
  
  fs.writeFileSync(appPath, fixed.join('\n'), 'utf-8');
  console.log(`✅ FIXED! Removed ${endIndex - startIndex} lines. New total: ${fixed.length} lines`);
  
} catch (err) {
  console.error('ERROR:', err.message);
  process.exit(1);
}
