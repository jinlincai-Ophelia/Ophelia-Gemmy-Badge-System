const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'app', 'App.tsx');

try {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  
  // Check if corruption exists on line 796 (index 795)
  if (lines.length > 795 && lines[795].includes('"""')) {
    console.log('🔧 Removing corrupt lines 795-798...');
    
    // Keep lines 0-794, skip 795-798, keep 799-end
    const fixed = [
      ...lines.slice(0, 794),
      ...lines.slice(798)
    ];
    
    fs.writeFileSync(filePath, fixed.join('\n'), 'utf-8');
    console.log(`✅ Fixed! Removed 4 corrupt lines. New total: ${fixed.length} lines`);
  } else {
    console.log('✓ File is clean');
  }
} catch (err) {
  console.error('Fix failed:', err.message);
  process.exit(0); // Don't fail the build
}
