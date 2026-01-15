const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/App.tsx');

// Read the file
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

console.log(`Total lines before: ${lines.length}`);
console.log(`Line 796 (index 795): ${lines[795].substring(0, 50)}...`);

// Remove lines 795-798 (indices 794-797)
const fixedLines = [
  ...lines.slice(0, 794),
  ...lines.slice(798)
];

console.log(`Total lines after: ${fixedLines.length}`);

// Write back
fs.writeFileSync(filePath, fixedLines.join('\n'), 'utf-8');

console.log('✓ Fixed! Removed lines 795-798');
