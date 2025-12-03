# SnipVault Testing Guide

## Quick Start

The dev server should be running at: **http://localhost:3000**

## Testing Checklist

### 1. Initial Load
- [ ] Page loads with dark theme
- [ ] Monospace font (JetBrains Mono) is applied
- [ ] Empty state shows "No snippets yet" message
- [ ] "Create First Snippet" button is visible

### 2. Create Your First Snippet
- [ ] Click "New Snippet" button
- [ ] Modal opens with editor
- [ ] Fill in:
  - Title: "Hello World"
  - Description: "A simple greeting"
  - Language: Select "javascript"
  - Code: Paste some JavaScript code
- [ ] Add tags: Type "demo" and press Enter
- [ ] Check "Mark as favorite" checkbox
- [ ] Verify preview shows syntax highlighting
- [ ] Click "Save Snippet"
- [ ] Modal closes and snippet appears in grid

### 3. Search Functionality (Cmd+K / Ctrl+K)
- [ ] Press `Cmd+K` (Mac) or `Ctrl+K` (Windows/Linux)
- [ ] Search modal opens
- [ ] Type to search snippets
- [ ] Use arrow keys to navigate results
- [ ] Press Enter to select a snippet
- [ ] Press Esc to close
- [ ] Verify search works with:
  - Title matches
  - Description matches
  - Code content matches
  - Tag matches

### 4. Snippet Card Actions
- [ ] Hover over a snippet card
- [ ] Click star icon to toggle favorite
- [ ] Click edit icon (pencil) to edit snippet
- [ ] Click delete icon (trash) to delete snippet
- [ ] Click "Copy" button
- [ ] Verify code is copied to clipboard

### 5. Edit Snippet
- [ ] Click edit icon on a snippet
- [ ] Modal opens with pre-filled data
- [ ] Make changes to title, code, etc.
- [ ] Verify preview updates in real-time
- [ ] Add/remove tags
- [ ] Save changes
- [ ] Verify changes persist

### 6. Filtering
- [ ] Use search box to filter by text
- [ ] Click "All" button - shows all snippets
- [ ] Click "Favorites" button - shows only favorites
- [ ] Select language from dropdown
- [ ] Combine filters (e.g., search + language)
- [ ] Verify filter counts are correct

### 7. Multiple Snippets
- [ ] Create 3-5 snippets with different:
  - Languages (JavaScript, Python, HTML, etc.)
  - Tags (react, api, utils, etc.)
  - Some favorites, some not
- [ ] Verify grid layout is responsive
- [ ] Test on different screen sizes

### 8. Syntax Highlighting
- [ ] Create snippets in different languages:
  - JavaScript/TypeScript
  - Python
  - HTML/CSS
  - JSON
  - Markdown
- [ ] Verify syntax highlighting works correctly
- [ ] Check preview in editor matches card preview

### 9. Data Persistence
- [ ] Create some snippets
- [ ] Refresh the page (F5)
- [ ] Verify all snippets are still there
- [ ] Close and reopen browser
- [ ] Verify data persists (localStorage)

### 10. Edge Cases
- [ ] Try creating snippet without title (should show alert)
- [ ] Try creating snippet without code (should show alert)
- [ ] Try very long code snippets
- [ ] Try snippets with special characters
- [ ] Try adding duplicate tags
- [ ] Try searching for non-existent snippets

## Keyboard Shortcuts

- **Cmd+K / Ctrl+K**: Open search modal
- **Esc**: Close modals
- **Enter**: Select item in search
- **Arrow Keys**: Navigate search results

## Expected Behavior

✅ **Working:**
- All CRUD operations (Create, Read, Update, Delete)
- Syntax highlighting with Shiki
- Fuzzy search with Cmd+K
- Filtering by favorites and language
- Tag system
- Copy to clipboard
- Data persistence in localStorage
- Dark mode hacker aesthetic
- Responsive grid layout

🚧 **Future Enhancements (Not Yet Implemented):**
- GitHub Gists sync
- iCloud sync
- Collections/Organizing snippets
- Export/Import functionality
- Desktop wrapper (Electron/Tauri) for global hotkeys
- More advanced search options

## Troubleshooting

**Syntax highlighting not working?**
- Check browser console for errors
- Shiki loads languages asynchronously - may take a moment
- Some languages might not be supported - will fallback to plain text

**Search not opening with Cmd+K?**
- Make sure you're not in an input field
- Try Ctrl+K on Windows/Linux
- Check browser console for errors

**Data not persisting?**
- Check browser localStorage (DevTools > Application > Local Storage)
- Verify Zustand persist middleware is working
- Check for localStorage quota errors in console

**Copy not working?**
- Check browser permissions for clipboard API
- Some browsers require HTTPS for clipboard access
- Try clicking the copy button again

## Success Criteria

The app is working correctly if:
1. ✅ You can create snippets with syntax highlighting
2. ✅ Cmd+K opens search and finds snippets
3. ✅ Filters work (favorites, language, search)
4. ✅ Copy button copies code to clipboard
5. ✅ All data persists after page refresh
6. ✅ Dark mode hacker aesthetic is applied

Happy testing! 🎉

