import { readFileSync, writeFileSync } from 'fs';

try {
  console.log('Reading App.tsx...');
  const content = readFileSync('./src/app/App.tsx', 'utf-8');
  const lines = content.split('\n');
  
  console.log(`Total lines: ${lines.length}`);
  console.log(`Line 796 preview: ${lines[795]?.substring(0, 50)}...`);
  
  // Remove lines 795-798 (array indices 794-797)
  const fixed = [
    ...lines.slice(0, 794),
    ...lines.slice(798)
  ];
  
  console.log(`Fixed lines: ${fixed.length}`);
  
  writeFileSync('./src/app/App.tsx', fixed.join('\n'), 'utf-8');
  console.log('✅ Successfully fixed App.tsx!');
  console.log('Removed 4 problematic lines (795-798)');
  
} catch (err) {
  console.error('❌ Error:', err.message);
  process.exit(1);
}
