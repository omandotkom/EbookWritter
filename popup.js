// EbookWritter - Popup Script with OpenAI Integration

let currentStep = 'config';
let isGenerating = false;
let apiKey = '';
let selectedModel = 'gpt-4o-mini';

// DOM Elements
const steps = {
  config: document.getElementById('step-config'),
  theme: document.getElementById('step-theme'),
  progress: document.getElementById('step-progress'),
  done: document.getElementById('step-done')
};

const elements = {
  apiKeyInput: document.getElementById('apiKey'),
  modelSelect: document.getElementById('model'),
  btnSaveConfig: document.getElementById('btn-save-config'),
  themeInput: document.getElementById('theme'),
  languageSelect: document.getElementById('language'),
  chaptersInput: document.getElementById('chapters'),
  styleSelect: document.getElementById('style'),
  btnGenerate: document.getElementById('btn-generate'),
  btnTest: document.getElementById('btn-test'),
  btnCancel: document.getElementById('btn-cancel'),
  btnNew: document.getElementById('btn-new'),
  btnChangeKey: document.getElementById('btn-change-key'),
  progressFill: document.getElementById('progress-fill'),
  progressText: document.getElementById('progress-text'),
  progressDetail: document.getElementById('progress-detail'),
  errorMessage: document.getElementById('error-message')
};

// Show step
function showStep(stepName) {
  Object.values(steps).forEach(step => step.classList.remove('active'));
  steps[stepName].classList.add('active');
  currentStep = stepName;
}

// Show error
function showError(message) {
  elements.errorMessage.textContent = message;
  elements.errorMessage.style.display = 'block';
  setTimeout(() => {
    elements.errorMessage.style.display = 'none';
  }, 5000);
}

// Update progress
function updateProgress(percent, text, detail) {
  elements.progressFill.style.width = `${percent}%`;
  elements.progressText.textContent = text;
  elements.progressDetail.textContent = detail || '';
}

// Save config to storage
async function saveConfig() {
  const key = elements.apiKeyInput.value.trim();
  const model = elements.modelSelect.value;
  
  if (!key) {
    showError('Mohon masukkan API Key!');
    return;
  }
  
  if (!key.startsWith('sk-')) {
    showError('API Key tidak valid! Harus dimulai dengan "sk-"');
    return;
  }
  
  apiKey = key;
  selectedModel = model;
  
  await chrome.storage.local.set({ 
    apiKey: key,
    model: model 
  });
  
  showStep('theme');
}

// Load config from storage
async function loadConfig() {
  const result = await chrome.storage.local.get(['apiKey', 'model']);
  
  if (result.apiKey) {
    apiKey = result.apiKey;
    elements.apiKeyInput.value = result.apiKey;
  }
  
  if (result.model) {
    selectedModel = result.model;
    elements.modelSelect.value = result.model;
  }
  
  if (apiKey) {
    showStep('theme');
  }
}

// Inject content script and send message
async function injectAndSendMessage(tabId, message) {
  try {
    // First try to inject the content script
    await chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ['content.js']
    });
    
    // Small delay to let script initialize
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Now send the message
    return await chrome.tabs.sendMessage(tabId, message);
  } catch (err) {
    console.error('Inject error:', err);
    throw new Error('Tidak dapat terhubung ke Google Docs. Pastikan halaman sudah dimuat sempurna.');
  }
}

// Test function - hardcoded content
async function testWriteToDocs() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url || !tab.url.includes('docs.google.com/document')) {
      showError('Silakan buka Google Docs terlebih dahulu!');
      return;
    }
    
    elements.btnTest.disabled = true;
    elements.btnTest.textContent = '⏳ Menulis...';
    
    const testContent = `BAB 1: TEST EBOOKWRITTER

Ini adalah konten test dari ekstensi EbookWritter.

1. Sub Bab Pertama

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.

2. Sub Bab Kedua

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.

Poin-Poin Penting:
• Ekstensi EbookWritter berhasil terhubung ke Google Docs
• Konten test berhasil ditulis
• Ekstensi siap digunakan untuk generate ebook dengan AI

--- Test Selesai ---`;
    
    await injectAndSendMessage(tab.id, {
      action: 'writeContent',
      content: testContent,
      chapterNum: 1,
      totalChapters: 1,
      isLast: true,
      isTest: true
    });
    
    elements.btnTest.textContent = '✅ Test Berhasil!';
    setTimeout(() => {
      elements.btnTest.disabled = false;
      elements.btnTest.textContent = '🧪 Test Tulis ke Docs';
    }, 2000);
    
  } catch (error) {
    showError('Test gagal: ' + error.message);
    elements.btnTest.disabled = false;
    elements.btnTest.textContent = '🧪 Test Tulis ke Docs';
  }
}

// Call OpenAI API
async function callOpenAI(prompt, maxTokens = 4000) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: selectedModel,
      messages: [
        {
          role: 'system',
          content: 'Anda adalah penulis ebook profesional. Tulis konten yang mendalam, informatif, dan menarik. Gunakan formatting yang jelas dengan heading dan sub-heading.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: maxTokens,
      temperature: 0.7
    })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Gagal menghubungi OpenAI API');
  }
  
  const data = await response.json();
  return data.choices[0].message.content;
}

// Generate chapter content using AI
async function generateChapterContent(theme, chapterNum, totalChapters, style, language, chapterTitle) {
  const styleDescriptions = {
    formal: 'formal dan profesional',
    casual: 'santai, mudah dipahami, dan friendly',
    academic: 'akademis dengan referensi ilmiah',
    storytelling: 'bercerita dengan narasi yang menarik'
  };
  
  const prompt = `Tulis konten BAB ${chapterNum} dari ebook dengan tema "${theme}".

Judul bab: "${chapterTitle}"

Persyaratan:
- Bahasa: ${language}
- Gaya penulisan: ${styleDescriptions[style]}
- Tulis 3-4 sub-bab dengan penjelasan mendalam
- Setiap sub-bab minimal 2 paragraf
- Tambahkan poin-poin penting di akhir bab
- Total konten minimal 800 kata
- Gunakan format:
  BAB ${chapterNum}: [JUDUL BAB]
  
  [Sub bab 1]
  [Isi konten]
  
  [Sub bab 2]  
  [Isi konten]
  
  ...dst

  Poin-Poin Penting:
  • [poin 1]
  • [poin 2]
  • [dst]

Tulis HANYA konten bab ini, tanpa pembuka atau penutup diluar format di atas.`;

  return await callOpenAI(prompt, 4000);
}

// Generate chapter titles using AI
async function generateChapterTitles(theme, totalChapters, language) {
  const prompt = `Buatkan ${totalChapters} judul bab untuk ebook dengan tema "${theme}".
Bahasa: ${language}

Format output (HANYA list judul, tanpa penjelasan lain):
1. [Judul Bab 1]
2. [Judul Bab 2]
3. [Judul Bab 3]
...dst

Buat judul yang menarik, runtut, dan saling berkesinambungan.`;

  const response = await callOpenAI(prompt, 1000);
  
  const titles = response.split('\n')
    .filter(line => /^\d+\.\s/.test(line.trim()))
    .map(line => line.replace(/^\d+\.\s*/, '').trim());
  
  return titles;
}

// Generate and write ebook
async function generateEbook() {
  const theme = elements.themeInput.value.trim();
  const chapters = parseInt(elements.chaptersInput.value);
  const style = elements.styleSelect.value;
  const language = elements.languageSelect.value;
  
  if (!theme) {
    showError('Mohon masukkan tema ebook!');
    return;
  }
  
  if (chapters < 1 || chapters > 20) {
    showError('Jumlah bab harus antara 1-20!');
    return;
  }
  
  isGenerating = true;
  showStep('progress');
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url || !tab.url.includes('docs.google.com/document')) {
      throw new Error('Silakan buka Google Docs terlebih dahulu!');
    }
    
    // Inject content script first
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate chapter titles
    updateProgress(5, 'Membuat struktur ebook...', 'AI sedang membuat judul bab');
    const chapterTitles = await generateChapterTitles(theme, chapters, language);
    
    // Generate content for each chapter
    for (let i = 0; i < chapters; i++) {
      if (!isGenerating) return;
      
      const percent = Math.round(((i + 1) / chapters) * 90) + 5;
      const title = chapterTitles[i] || `Bab ${i + 1}`;
      
      updateProgress(percent, `Menulis Bab ${i + 1} dari ${chapters}...`, `Menggenerate: "${title}"`);
      
      const content = await generateChapterContent(theme, i + 1, chapters, style, language, title);
      
      await chrome.tabs.sendMessage(tab.id, {
        action: 'writeContent',
        content: content,
        chapterNum: i + 1,
        totalChapters: chapters,
        isLast: i === chapters - 1
      });
      
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    updateProgress(100, 'Selesai!', 'Semua bab berhasil ditulis');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    showStep('done');
    
  } catch (error) {
    showError(error.message);
    showStep('theme');
  } finally {
    isGenerating = false;
  }
}

// Event Listeners
elements.btnSaveConfig.addEventListener('click', saveConfig);

elements.apiKeyInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') saveConfig();
});

elements.btnGenerate.addEventListener('click', generateEbook);

elements.btnTest.addEventListener('click', testWriteToDocs);

elements.themeInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') generateEbook();
});

elements.btnCancel.addEventListener('click', () => {
  isGenerating = false;
  showStep('theme');
});

elements.btnNew.addEventListener('click', () => {
  elements.themeInput.value = '';
  elements.chaptersInput.value = 5;
  showStep('theme');
});

elements.btnChangeKey.addEventListener('click', () => {
  showStep('config');
});

// Initialize
loadConfig();
showStep(apiKey ? 'theme' : 'config');
