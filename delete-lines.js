const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'App.tsx');
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

console.log(`Total lines: ${lines.length}`);
console.log(`Line 796: ${lines[795].substring(0, 60)}...`);

// Remove lines 795-798 (indices 794-797)
const newLines = [
  ...lines.slice(0, 794),
  ...lines.slice(798)
];

fs.writeFileSync(filePath, newLines.join('\n'), 'utf-8');
console.log(`Fixed! New total: ${newLines.length} lines`);
