import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const appPath = resolve(process.cwd(), 'src/app/App.tsx');

try {
  const content = readFileSync(appPath, 'utf-8');
  const lines = content.split('\n');
  
  // Check for the problematic pattern on line 796 (index 795)
  if (lines[795] && lines[795].includes('"""系列')) {
    console.log('🔧 Fixing Unicode error in App.tsx...');
    
    // Remove lines 795-798 (indices 794-797)
    const fixed = [...lines.slice(0, 794), ...lines.slice(798)];
    
    writeFileSync(appPath, fixed.join('\n'), 'utf-8');
    console.log('✅ Fixed! Removed corrupt lines 795-798.');
  }
} catch (error) {
  console.error('Fix script error:', error.message);
}
