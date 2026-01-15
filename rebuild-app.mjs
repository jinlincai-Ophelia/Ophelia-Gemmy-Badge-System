import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, 'src', 'app', 'App.tsx');
const lines = readFileSync(filePath, 'utf-8').split('\n');

console.log(`Before: ${lines.length} lines`);

// Remove lines 795-798 (indices 794-797)
const fixed = [...lines.slice(0, 794), ...lines.slice(798)];

console.log(`After: ${fixed.length} lines`);

writeFileSync(filePath, fixed.join('\n'), 'utf-8');
console.log('✓ Fixed!');
