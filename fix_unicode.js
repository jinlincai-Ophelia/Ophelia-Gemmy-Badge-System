const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tmp', 'sandbox', 'src', 'app', 'App.tsx');

// Read the file
let content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

// Remove lines 795-798 (indices 794-797 in 0-based)
const newLines = [
  ...lines.slice(0, 794),
  ...lines.slice(798)
];

// Write back
fs.writeFileSync(filePath, newLines.join('\n'), 'utf8');

console.log('Fixed! Removed lines 795-798.');
