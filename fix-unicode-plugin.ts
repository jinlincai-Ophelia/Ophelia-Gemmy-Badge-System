import { Plugin } from 'vite';
import { readFileSync } from 'fs';

export function fixUnicodePlugin() {
  return {
    name: 'fix-unicode',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      // Only process App.tsx
      if (!id.includes('App.tsx')) return null;
      
      const lines = code.split('\n');
      
      // Check if problematic lines exist (around line 796)
      const hasBadLine = lines.some((line, idx) => 
        idx >= 794 && idx <= 798 && line.includes('"""系列')
      );
      
      if (hasBadLine) {
        console.log('🔧 Fixing Unicode error in App.tsx during transform...');
        // Remove lines 795-798 (indices 794-797)
        const fixed = [...lines.slice(0, 794), ...lines.slice(798)];
        console.log('✅ Fixed! Removed 4 problematic lines.');
        return {
          code: fixed.join('\n'),
          map: null
        };
      }
      
      return null;
    }
  };
}