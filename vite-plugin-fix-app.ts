import { Plugin } from 'vite';
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

export function fixAppPlugin(): Plugin {
  let fixed = false;
  
  return {
    name: 'fix-app-corruption',
    enforce: 'pre',
    
    buildStart() {
      if (fixed) return;
      
      const appPath = resolve(__dirname, 'src/app/App.tsx');
      
      try {
        const content = readFileSync(appPath, 'utf-8');
        const lines = content.split('\n');
        
        // Check if corruption exists - looking for the malformed """ on line 796
        if (lines.length > 795) {
          const line796 = lines[795];
          
          if (line796.includes('"""') || line796.includes('"')) {
            console.log('🔧 Detected corrupt lines in App.tsx - fixing...');
            
            // Remove lines 795-798 (indices 794-797)
            const fixedLines = [
              ...lines.slice(0, 794),
              ...lines.slice(798)
            ];
            
            writeFileSync(appPath, fixedLines.join('\n'), 'utf-8');
            console.log(`✅ Fixed App.tsx! Removed corrupt lines 795-798.`);
            fixed = true;
          }
        }
      } catch (err) {
        console.error('Fix plugin error:', err);
      }
    }
  };
}
