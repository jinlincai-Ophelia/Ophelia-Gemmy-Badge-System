# CRITICAL FIX REQUIRED - App.tsx Lines 795-798

## Problem
Lines 795-798 contain malformed Unicode quotation marks causing syntax errors.

## The Bad Code (DELETE THESE 4 LINES):
```
        {
          title: "AI 辅助洞察"""系列。</>,
          c3: <><b>收集与揭晓</b><br/>游戏虽"无聊"，但靠"收集与揭晓"留人。最吸引点是永远有"???"剪影和有梗客人（如"富二代"）。</> 用""+。</>
        },
```

## Manual Fix Steps:

### Option 1: Delete in Your Editor
1. Open `/src/app/App.tsx` in your code editor
2. Go to line 795
3. Select and delete lines 795-798 (exactly 4 lines)
4. Save the file

### Option 2: Use Find & Replace
1. Open `/src/app/App.tsx`
2. Search for this exact text (including the line break before it):
```
        },
        {
          title: "AI 辅助洞察"""
```
3. You'll find TWO occurrences:
   - First occurrence (line ~794-796): This is the BAD one with """"  
   - Second occurrence (line ~799-800): This is the GOOD one with ",
4. Delete ONLY the bad object from the first occurrence (lines 795-798)

### Option 3: Manual Line Selection
In your editor:
- Line 794 ends with: `},` ← KEEP THIS
- Lines 795-798: DELETE THESE ENTIRE 4 LINES  
- Line 799 starts with: `        {` ← KEEP THIS
- Line 800 has: `title: "AI 辅助洞察",` ← KEEP THIS (note the correct comma)

## After Fix
The file should go directly from line 794 to what is currently line 799:
```javascript
          c3: <><b>收集与揭晓</b><br/>游戏虽"无聊"，但靠"收集与揭晓"留人。最吸引点是永远有"???"剪影和有梗客人（如"富二代"）。</>
        },
        {
          title: "AI 辅助洞察",
          c1: <AIAssistedInsightsSection lang="zh" />,
```

## Why Automated Tools Failed
The problematic lines contain special Unicode quotation mark characters (U+201C, U+201D) that cannot be matched by the text editing tools available in this environment.

## Verification
After making the change:
1. Save the file
2. The error "Unexpected character '\"'" should disappear
3. The application should compile and run successfully
