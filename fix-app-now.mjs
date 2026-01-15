import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const appPath = resolve(__dirname, './src/app/App.tsx');

try {
  const content = readFileSync(appPath, 'utf-8');
  const lines = content.split('\n');
  
  console.log(`Total lines: ${lines.length}`);
  console.log(`Line 796 preview: "${lines[795]?.substring(0, 50)}..."`);
  
  // Check if bad lines exist
  if (lines[795] && lines[795].includes('"""系列')) {
    console.log('🔧 Found problematic lines. Fixing...');
    
    // Remove lines 795-798 (indices 794-797)
    const fixed = [...lines.slice(0, 794), ...lines.slice(798)];
    
    writeFileSync(appPath, fixed.join('\n'), 'utf-8');
    console.log('✅ Successfully fixed! Removed 4 problematic lines.');
    console.log(`New line count: ${fixed.length}`);
  } else {
    console.log('✓ File is already clean.');
  }
} catch (error) {
  console.error('❌ Error:', error.message);
  process.exit(1);
}
