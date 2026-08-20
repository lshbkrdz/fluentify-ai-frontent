chrome.runtime.onInstalled.addListener(async () => {
  const data = await chrome.storage.sync.get([
    "myLanguage",
    "otherLanguage",
    "activeFloatingMode"
  ]);

  const updates = {};

  if (!data.myLanguage) updates.myLanguage = "Georgian";
  if (!data.otherLanguage) updates.otherLanguage = "English";
  if (!data.activeFloatingMode) updates.activeFloatingMode = "translate";

  if (Object.keys(updates).length > 0) {
    await chrome.storage.sync.set(updates);
  }
});