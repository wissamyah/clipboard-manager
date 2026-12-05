# Chrome Web Store Update Guide for Clipboard Manager v2.5.0

## Pre-Update Checklist
- [x] Version updated in manifest.json to "2.5.0"
- [x] documentation.html updated for the new interface and features
- [x] privacy_policy.html updated (2.5: optional site access for "Show the page for copies"; 2.4: source page stored with right-click "Save selection", one-click stop; 2.3: paste into the page, right-click paste list, pausing, wider secret skipping; 2.2: automatic saving from the system clipboard, offscreen/alarms permissions, site access removed)
- [ ] Load the unpacked extension and test on a real Chrome profile (see "What to test" below)
- [ ] Test the update path: install v1.2.1 with some saved items, then load v2.5.0 over it and confirm the history is migrated
- [ ] Publish the updated privacy_policy.html to its public URL (GitHub Pages) **before** submitting. It now needs `tokens.css`, `pages.css`, `js/theme-init.js` and `icon-48.png` next to it
- [ ] Confirm the "Last updated" / "Effective" dates in privacy_policy.html match the day you publish
- [ ] Create a backup of the current store version

### What to test
- Save, copy, pin, favorite, delete + Undo, edit, tags, new snippet
- Light, dark and system themes
- Turning "Save copies automatically" on and off (no permission prompt). With it on, copy text in another app, in the address bar and on a page: each appears within about a second, also while Chrome is in the background
- Update path for capture: load v2.1.0 with automatic saving on, then load v2.2.0 over it. Capture keeps working and `chrome://extensions` no longer lists site access
- Right-click → "Save selection to Clipboard Manager" (new in 2.4): the item shows the site under its text; clicking the site opens the page in a new tab, and the details panel shows the page title. Nothing is recorded in an Incognito window (when the extension is allowed there). Saving the same text from another page updates the site. Export → import keeps it
- "Show the page for copies" (new in 2.5): with automatic saving on, turn it on in Settings. Chrome asks for site access; declining leaves it off with a toast. Allowed: copy text with Ctrl/Cmd+C on an already open page and on a newly loaded one, and on a page's Copy button that uses execCommand: the item shows the site. Copies from another app, the address bar and an Incognito window show none. Turn it off: `chrome://extensions` no longer lists site access. Removing site access on `chrome://extensions` turns the setting off. Stopping automatic saving unregisters the page script
- Paste into the page (new in 2.3): focus an `<input>`, a `<textarea>`, a rich editor (Gmail compose) and a field inside an iframe, then open the popup and press Ctrl/Cmd+Enter on an item. The text lands at the caret and the popup closes. With no field focused, or on `chrome://` pages, it copies instead and says so. Repeat from the side panel and the floating window
- Right-click a text field → "Paste from Clipboard Manager": pinned items first, then recent ones; the list follows the history as it changes
- Ctrl/Cmd+1…9 copies the row in that position; holding Ctrl/Cmd shows the numbers
- Hover a row: the type icon becomes a checkbox; ticking it starts a selection. Select items → copy several as one
- With automatic saving on: ⋯ → "Pause saving for 5 minutes", and the pause button at the right of the footer (hidden while automatic saving is off or paused). Copies made during the pause never appear, the footer shows the resume time, "Resume" works, and saving restarts by itself when the time is up
- Stop (new in 2.4): with automatic saving on, the square button in the footer turns it off; the toast's Undo turns it back on (and restores a pause that was running). The footer then reads "Automatic saving is off · Turn on", which turns it on in one click. ⋯ → "Stop automatic saving" / "Turn on automatic saving" do the same. Turning it off in Settings shows no footer pill
- Toolbar icon (new in 2.4): right-click it. Running: "Pause saving for 5 minutes", "Pause saving for 1 hour", "Stop automatic saving". Paused: "Resume saving", "Stop automatic saving". Stopped: "Turn on automatic saving". Automatic saving never turned on: none of these. The badge reads "II" while paused and "off" after a stop, and the tooltip says the same; after "Save selection" the check mark flashes and the badge returns to that state
- A private key, a JWT and a `ghp_…` token are not captured; with "Skip card numbers and secret keys" off they are
- The gear at the right of the footer opens Settings. In a narrow side panel the footer drops key hints instead of clipping them
- Alt+Shift+V shortcut, the side panel and floating window buttons next to Save, import and export

## Step 1: Create Extension Package
The folder now contains development files that must **not** be uploaded (`node_modules`, `package.json`, docs).

```bash
# macOS / Linux, run in the extension directory:
zip -r ../clipboard-manager-v2.5.0.zip \
  manifest.json background.js popup.html popup.js offscreen.html \
  styles.css tokens.css pages.css \
  documentation.html privacy_policy.html \
  icon-16.png icon-48.png icon-128.png js
```

```powershell
# Windows PowerShell:
Compress-Archive -Force -DestinationPath ../clipboard-manager-v2.5.0.zip -Path `
  manifest.json, background.js, popup.html, popup.js, offscreen.html, styles.css, tokens.css, pages.css, `
  documentation.html, privacy_policy.html, icon-16.png, icon-48.png, icon-128.png, js
```

## Step 2: Access Developer Dashboard
1. Go to: https://chrome.google.com/webstore/devconsole
2. Sign in with your Google account
3. Find "Clipboard Manager" in your extensions list

## Step 3: Upload New Package
1. Click on "Clipboard Manager" extension
2. Navigate to "Package" tab
3. Click "Upload new package"
4. Upload `clipboard-manager-v2.5.0.zip`
5. Wait for validation to complete

## Step 4: Update Store Listing

### Update Description
Replace the v1.2.1 feature text (the statistics dashboard, storage optimization, compression and markdown preview no longer exist):

```
NEW IN 2.5
• Optional: text you copy on a web page shows the site it came from (asks for site access; off by default)

NEW IN 2.4
• Text saved with right-click "Save selection" shows the site it came from; click it to go back to the page
• Stop automatic saving in one click, from the footer, the menu or by right-clicking the toolbar icon
• The toolbar icon shows when automatic saving is paused or off

NEW IN 2.3
• Paste a saved item straight into the page: Ctrl/Cmd+Enter, or right-click a text field
• Ctrl/Cmd+1 to 9 copies the item in that position
• Hover an item and tick its checkbox to select several; copy them as one
• Pause automatic saving for 5 minutes or 1 hour, from the menu or the footer
• Automatic saving skips private keys and access tokens as well as card numbers

NEW IN 2.2
• Automatic saving now records text you copy anywhere on your computer, not only on web pages (optional, off by default)
• No access to the sites you visit is needed (2.5 asks for it only if you turn on "Show the page for copies")
• Floating window, with one-click buttons for it and the side panel

VERSION 2.0 - A COMPLETE REDESIGN

NEW
• New interface: compact list, one search bar, click any item to copy
• Light and dark themes that follow your system
• Automatic saving (optional): record what you copy without pressing Save
• Edit saved text, name it, and build reusable snippets
• Side panel: keep your history open beside the page
• Keyboard shortcut (Alt+Shift+V) and right-click "Save selection"
• Undo for deletes

ORGANIZE
• Search text, names and tags with highlighted matches
• Combine filters: Pinned, Favorites, Links, Code and your tags
• Pins and favorites are never removed automatically
• Select several items to pin, favorite or delete at once

PRIVATE BY DESIGN
• Everything stays on your device
• No accounts, no analytics, no network requests
• Full JSON backup and restore
```

### Update Screenshots (Recommended)
The five screenshots in `store-assets/` (1280x800 PNG) were regenerated for the 2.5.0 interface; upload them in place of the earlier ones.
1. `screenshot-1-history.png`: main list, light theme, a hovered row with its checkbox and actions; rows show the site a copy came from, and the footer shows the pause and stop buttons
2. `screenshot-2-search.png`: search with highlighted matches and filter chips (search covers the source site)
3. `screenshot-3-edit.png`: item details / editing, with the page the text came from ("From …")
4. `screenshot-4-settings.png`: settings: automatic saving, secret skipping and "Show the page for copies"
5. `screenshot-5-dark-sidepanel.png`: dark theme in the side panel, with source sites on rows
The cover and small promo images are unchanged.

## Step 5: Privacy Practices
Open the "Privacy practices" tab. Several answers change in v2.0.0.

### Single purpose
"Save, organize and reuse text the user copies (a clipboard history)."

### Permission Justifications
- **clipboardRead**: "Reads clipboard text when the user clicks Save. If the user turns on 'Save copies automatically', also reads the clipboard about once a second to add newly copied text to the local history"
- **clipboardWrite**: "Copies a saved item back to the clipboard when the user clicks it"
- **storage**: "Stores the clipboard history and settings locally on the user's device"
- **contextMenus**: "Adds 'Save selection to Clipboard Manager' on selected text, on text fields a 'Paste from Clipboard Manager' submenu listing the user's pinned and most recent saved items, and on the toolbar icon the controls to pause, resume, stop or turn on automatic saving"
- **activeTab**: "Gives access to the current page only when the user invokes the extension there: to read the selected text for 'Save selection' (stored locally with the page's address and title, so the item shows where it came from; not in Incognito), or to insert a saved item the user picked into the focused text field"
- **scripting**: "Reads the selected text for 'Save selection', and inserts the saved item the user chose into the focused text field ('Paste into the page'). The injected function is part of the package; nothing runs on a page without a user action"
- **sidePanel**: "Lets the user open their clipboard history in Chrome's side panel"
- **offscreen**: "Service workers cannot read the clipboard. While the user has 'Save copies automatically' turned on, an offscreen document (reason: CLIPBOARD) reads the clipboard text and passes it to the service worker, which stores it in chrome.storage.local. The document is closed when the setting is turned off. Nothing is transmitted"
- **alarms**: "A one-minute alarm, set only while 'Save copies automatically' is on, re-opens the offscreen clipboard document if Chrome has closed it. A second, one-off alarm resumes automatic saving when a pause the user started ends"
- **Host permissions** (optional, `http://*/*` and `https://*/*`, never requested at install): "Requested only when the user turns on 'Show the page for copies' in Settings, and removed when they turn it off. While that setting and automatic saving are on, a content script (js/copy-source.js, in the package) listens for copy and cut events on web pages and tells the service worker that a copy happened; it does not read the page, the selection or the clipboard. The service worker takes the tab's URL and title from the message sender and stores them locally with the copied text, so the item can show the site it came from. Not recorded in Incognito. Nothing is transmitted"

### Remote code
- "No, I am not using remote code"

### Data usage
v1.2.1 declared "This extension does not collect user data". With automatic saving, the extension handles whatever text the user copies, in any app (stored locally, never transmitted); this can include passwords and other personal data. Read the dashboard's definitions carefully before certifying; the cautious choice is to declare **Website content**, **Authentication information** and **Personal communications**, and state in the justification that the data is stored only on the device. The setting's description in the extension is the in-product disclosure; keep it in sync with the policy.
- ✅ "I do not sell or transfer user data to third parties, outside of the approved use cases"
- ✅ "I do not use or transfer user data for purposes that are unrelated to my item's single purpose"
- ✅ "I do not use or transfer user data to determine creditworthiness or for lending purposes"

### Privacy policy URL
Must point to the published v2.5.0 policy.

## Step 6: Distribution Settings
- **Visibility**: Public
- **Geographic distribution**: All regions
- **Pricing**: Free

## Step 7: Submit for Review
1. Click "Submit for review"
2. Review checklist
3. Click "Submit"

## Review Timeline
- v2.5.0 adds optional host permissions (http/https), requested at runtime only for "Show the page for copies". Optional permissions show no install warning, but host access tends to trigger an in-depth review. Declaring **Web history** in the data-usage answers is now the safer choice
- v2.4.0 adds no permission. "Save selection" now stores the page's address and title with the text (locally); the activeTab justification and the privacy policy say so. Consider whether the data-usage answers should also declare **Web history** for this, given the dashboard's definition
- v2.3.0 adds no permission, but it starts writing into pages (at the user's request) through the existing activeTab and scripting permissions; the justifications above were updated for that
- v2.2.0 widens what automatic saving reads (the system clipboard) and adds the offscreen and alarms permissions, so expect an in-depth review that can take longer than the usual 1-3 business days
- Email notification upon approval/rejection

## What existing users will see
- The permissions added since v1.2.1 (contextMenus, activeTab, scripting, sidePanel, offscreen, alarms) do not show an install warning, so the update should not disable the extension. Verify this with the update-path test above
- No site access is requested at install or update; only the optional "Show the page for copies" setting asks for it. Users who had automatic saving on in v2.0-2.1 keep it on, now covering copies made anywhere; the site access they granted is removed
- Their history is migrated automatically on first run

## Common Rejection Reasons
1. **Privacy policy mismatch**: The public policy must describe automatic saving and match the data-usage answers
2. **Unclear permissions**: Use the justifications above
3. **Screenshot issues**: Screenshots must show the current interface
4. **Description violations**: Remove promotional language

## Post-Approval
1. Test update from Chrome Web Store
2. Monitor user reviews
3. Track metrics in Analytics tab

## Important Links
- Developer Dashboard: https://chrome.google.com/webstore/devconsole
- Extension Policies: https://developer.chrome.com/docs/webstore/program-policies
- Best Practices: https://developer.chrome.com/docs/webstore/best-practices
- Support: https://support.google.com/chrome_webstore/

## Notes
- ⚠️ Cannot rollback versions once published
- 💡 Consider gradual rollout (5% → 100%)
- 📊 Monitor Analytics for user trends

## Screenshot helper
Paste into the DevTools console of the popup (right-click the popup → Inspect) to centre it on a 1280x800 canvas.

```js
document.documentElement.style.cssText = 'width:1280px;height:800px;margin:0;padding:0;background:#e9ebf0;';
document.body.style.cssText = 'width:1280px;height:800px;margin:0;padding:0;position:relative;background:#e9ebf0;overflow:visible;';
const app = document.getElementById('app');
app.style.cssText = 'width:440px;height:600px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,0.25);';
```
