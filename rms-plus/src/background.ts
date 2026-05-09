/** Open the Side Panel when the user clicks the toolbar action (Chrome Side Panel API). */
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch((err) => {
  console.error("[RMS+] setPanelBehavior failed:", err);
});
