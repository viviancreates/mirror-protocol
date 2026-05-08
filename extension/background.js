chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);

  chrome.storage.local.set({
    current_tab: {
      url: tab.url,
      title: tab.title,
      timestamp: Date.now(),
    },
  });
});