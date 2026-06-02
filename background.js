// EbookWritter - Background Script

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('EbookWritter: Extension installed successfully');
  }
});

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Background received message:', request);
  
  if (request.action === 'getStatus') {
    sendResponse({ status: 'active' });
  }
  
  return true;
});

// Handle tab updates to detect Google Docs
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.includes('docs.google.com/document')) {
    console.log('EbookWritter: Google Docs tab detected');
  }
});
