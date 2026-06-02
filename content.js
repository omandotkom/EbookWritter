// EbookWritter - Content Script for Google Docs

(function() {
  'use strict';
  
  let isInitialized = false;
  let messageListener = null;
  
  function init() {
    if (isInitialized) return;
    isInitialized = true;
    
    console.log('EbookWritter: Content script initialized');
    
    // Create a hidden textarea for clipboard operations
    if (!document.getElementById('ebookwritter-helper')) {
      const textarea = document.createElement('textarea');
      textarea.id = 'ebookwritter-helper';
      textarea.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
      document.body.appendChild(textarea);
    }
    
    if (messageListener) {
      chrome.runtime.onMessage.removeListener(messageListener);
    }
    
    messageListener = (request, sender, sendResponse) => {
      console.log('EbookWritter: Received message', request.action);
      
      if (request.action === 'writeContent') {
        handleWriteContent(request)
          .then(() => sendResponse({ success: true }))
          .catch(error => {
            console.error('EbookWritter Error:', error);
            sendResponse({ success: false, error: error.message });
          });
        return true;
      }
    };
    
    chrome.runtime.onMessage.addListener(messageListener);
  }
  
  async function handleWriteContent(request) {
    const { content, chapterNum, isTest } = request;
    
    try {
      await sleep(500);
      
      let fullContent = content;
      if (chapterNum > 1 && !isTest) {
        fullContent = '\n\n' + content;
      }
      
      // Focus on editor first
      const editor = document.querySelector('.kix-appview-editor');
      if (editor) {
        editor.focus();
        editor.click();
        await sleep(300);
      }
      
      // Use helper textarea to set clipboard and paste
      const helper = document.getElementById('ebookwritter-helper');
      helper.value = fullContent;
      helper.focus();
      helper.select();
      
      // Copy to clipboard
      document.execCommand('copy');
      await sleep(100);
      
      // Focus back to editor
      if (editor) {
        editor.focus();
        editor.click();
        await sleep(100);
      }
      
      // Paste
      document.execCommand('paste');
      await sleep(300);
      
      console.log(`EbookWritter: Bab ${chapterNum} selesai`);
      return true;
      
    } catch (error) {
      console.error('EbookWritter: Error', error);
      throw error;
    }
  }
  
  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  function isGoogleDocs() {
    return window.location.hostname === 'docs.google.com' && 
           window.location.pathname.includes('/document/');
  }
  
  if (isGoogleDocs()) {
    init();
    setTimeout(init, 1000);
    setTimeout(init, 3000);
  }
  
})();
