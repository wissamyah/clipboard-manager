/**
 * Copy notifier, registered on web pages only while "Show the page for
 * copies" and automatic saving are both on (see syncCopySource in
 * background.js).
 *
 * It tells the service worker that a copy or cut happened on this page, and
 * nothing else: it never reads the selection, the clipboard or the page. The
 * service worker takes the page's address and title from Chrome (sender.tab)
 * and attaches them to the text the clipboard watcher reports next.
 */
'use strict';

(() => {
  function report() {
    // After the extension is reloaded or updated this copy of the script is
    // orphaned: stop listening instead of throwing on every copy.
    if (!chrome.runtime?.id) {
      document.removeEventListener('copy', report, true);
      document.removeEventListener('cut', report, true);
      return;
    }
    try {
      chrome.runtime.sendMessage({ type: 'cm:copied' }).catch(() => {});
    } catch {
      /* extension context gone */
    }
  }

  document.addEventListener('copy', report, true);
  document.addEventListener('cut', report, true);
})();
