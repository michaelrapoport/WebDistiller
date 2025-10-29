let analysisData = null;
let selectedPages = [];

async function analyzeUrl() {
  const url = document.getElementById('urlInput').value.trim();
  const apiKey = document.getElementById('apiKeyInput').value.trim();

  if (!url || !apiKey) {
    alert('Please provide both URL and API key');
    return;
  }

  // Validate URL
  try {
    new URL(url);
  } catch (e) {
    alert('Please enter a valid URL');
    return;
  }

  // Show loading state
  const analyzeBtn = document.getElementById('analyzeBtn');
  const statusContainer = document.getElementById('statusContainer');
  const statusText = document.getElementById('statusText');
  
  analyzeBtn.disabled = true;
  analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
  statusContainer.classList.remove('hidden');
  statusText.textContent = 'Analyzing page structure with Gemini...';

  // Hide previous results
  document.getElementById('treeContainer').classList.add('hidden');
  document.getElementById('outputContainer').classList.add('hidden');

  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, apiKey })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Analysis failed');
    }

    analysisData = data.analysis;
    selectedPages = [];
    
    // Collect all pages from tree
    collectPages(data.analysis.pages, selectedPages);

    // Display tree
    displayTree(data.analysis);

    statusContainer.classList.add('hidden');
    analyzeBtn.disabled = false;
    analyzeBtn.innerHTML = '🔍 Analyze & Preview Structure';

  } catch (error) {
    statusText.textContent = `Error: ${error.message}`;
    statusContainer.classList.remove('hidden');
    setTimeout(() => statusContainer.classList.add('hidden'), 5000);
    
    analyzeBtn.disabled = false;
    analyzeBtn.innerHTML = '🔍 Analyze & Preview Structure';
  }
}

function collectPages(pages, collection) {
  for (const page of pages) {
    collection.push({
      url: page.url,
      title: page.title,
      topic: page.topic,
      priority: page.priority
    });
    
    if (page.children && page.children.length > 0) {
      collectPages(page.children, collection);
    }
  }
}

function displayTree(analysis) {
  const treeContainer = document.getElementById('treeContainer');
  const treeContent = document.getElementById('treeContent');
  
  let html = `
    <div class="mb-4 p-4 bg-purple-500/20 rounded-lg">
      <h3 class="text-xl font-bold mb-2">📚 ${analysis.rootTopic}</h3>
      <p class="text-sm text-gray-300">Total pages to process: ${selectedPages.length}</p>
    </div>
  `;
  
  html += renderTreeNodes(analysis.pages);
  
  treeContent.innerHTML = html;
  treeContainer.classList.remove('hidden');
}

function renderTreeNodes(pages, level = 0) {
  let html = '';
  
  for (const page of pages) {
    const priorityColor = {
      high: 'text-red-400',
      medium: 'text-yellow-400',
      low: 'text-green-400'
    }[page.priority] || 'text-gray-400';
    
    html += `
      <div class="tree-item priority-${page.priority}" style="margin-left: ${level * 1}rem">
        <div class="tree-node">
          <span class="mr-2 ${priorityColor}">
            ${page.priority === 'high' ? '🔴' : page.priority === 'medium' ? '🟡' : '🟢'}
          </span>
          <div class="flex-1">
            <div class="font-semibold">${escapeHtml(page.title)}</div>
            <div class="text-sm text-gray-400">${escapeHtml(page.topic)}</div>
          </div>
        </div>
        ${page.children && page.children.length > 0 ? renderTreeNodes(page.children, level + 1) : ''}
      </div>
    `;
  }
  
  return html;
}

async function startGeneration() {
  const apiKey = document.getElementById('apiKeyInput').value.trim();
  const url = document.getElementById('urlInput').value.trim();

  if (!selectedPages || selectedPages.length === 0) {
    alert('No pages to process');
    return;
  }

  // Limit to prevent excessive API calls
  if (selectedPages.length > 50) {
    if (!confirm(`This will process ${selectedPages.length} pages, which may take several minutes and consume significant API quota. Continue?`)) {
      return;
    }
  }

  // Show progress
  const progressContainer = document.getElementById('progressContainer');
  const progressText = document.getElementById('progressText');
  const progressPercent = document.getElementById('progressPercent');
  const progressBar = document.getElementById('progressBar');
  const generateBtn = document.getElementById('generateBtn');
  
  generateBtn.disabled = true;
  generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
  progressContainer.classList.remove('hidden');
  document.getElementById('outputContainer').classList.add('hidden');

  try {
    progressText.textContent = `Processing ${selectedPages.length} pages...`;
    progressPercent.textContent = '0%';
    progressBar.style.width = '0%';

    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pages: selectedPages,
        apiKey: apiKey,
        rootUrl: url
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Generation failed');
    }

    // Show completion
    progressPercent.textContent = '100%';
    progressBar.style.width = '100%';
    progressText.textContent = 'Complete! ✅';

    // Display output
    displayOutput(data);

    generateBtn.disabled = false;
    generateBtn.innerHTML = '✨ Generate Knowledge Graph';

  } catch (error) {
    progressText.textContent = `Error: ${error.message}`;
    setTimeout(() => progressContainer.classList.add('hidden'), 5000);
    
    generateBtn.disabled = false;
    generateBtn.innerHTML = '✨ Generate Knowledge Graph';
  }
}

function displayOutput(data) {
  const outputContainer = document.getElementById('outputContainer');
  const outputText = document.getElementById('outputText');
  const stats = document.getElementById('stats');
  
  outputText.value = data.knowledgeGraph;
  
  stats.innerHTML = `
    <div class="flex gap-4">
      <span>✅ Processed: <strong>${data.stats.processed}</strong></span>
      <span>❌ Failed: <strong>${data.stats.failed}</strong></span>
      <span>📄 Total: <strong>${data.stats.total}</strong></span>
    </div>
  `;
  
  outputContainer.classList.remove('hidden');
  
  // Scroll to output
  outputContainer.scrollIntoView({ behavior: 'smooth' });
}

function copyToClipboard() {
  const outputText = document.getElementById('outputText');
  outputText.select();
  document.execCommand('copy');
  
  // Show feedback
  const btn = event.target;
  const originalText = btn.innerHTML;
  btn.innerHTML = '✅ Copied!';
  setTimeout(() => {
    btn.innerHTML = originalText;
  }, 2000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
  const inputs = ['urlInput', 'apiKeyInput'];
  inputs.forEach(id => {
    document.getElementById(id)?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        analyzeUrl();
      }
    });
  });
});
