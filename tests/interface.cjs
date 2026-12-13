// npm install --no-save --package-lock=false jsdom@31
// node --test tests/interface.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const script = readFileSync(join(__dirname, '../google-ai-studio-zh.user.js'), 'utf8');

function studio(t, path, html = '') {
  const { window } = new JSDOM(html, {
    url: 'https://aistudio.google.com' + path,
    runScripts: 'outside-only',
  });
  t.after(() => window.close());
  const commands = [];
  let frame;
  Object.assign(window, {
    GM_getValue: (_, initial) => initial,
    GM_setValue() {},
    GM_registerMenuCommand: (_, fn) => commands.push(fn),
    requestAnimationFrame(fn) { frame = fn; return 1; },
  });
  window.eval(script);
  async function render() {
    await Promise.resolve();
    assert.ok(frame, 'Expected a scheduled DOM scan');
    const run = frame;
    frame = null;
    run();
  }
  return { window, body: window.document.body, render, commands };
}

test('late menus, search and announcement text switch languages and restore exactly', async t => {
  const { body, render, commands } = studio(t, '/prompts/new_chat');
  await render();
  body.innerHTML = `<div class="cdk-overlay-pane">
    <input placeholder="Start a chat or vibe code an app" value="Camera">
    <kbd>/build</kbd><span>Vibe code an app</span>
    <span>Start a chat with a model</span><span>Search the Gemini API documentation</span>
    <span>Create an API key</span><span>View keyboard shortcuts</span>
    <div role="menu"><a href="https://drive.google.com/">Drive</a>
      <button>Upload file</button><button>Record Audio</button><button>Camera</button>
      <button>YouTube Video</button><button>Sample Media</button><mat-icon>camera</mat-icon></div>
    <span>User settings</span><span>Other products</span><span>Your account ToS: Paid services</span>
    <span>View AI Studio and Gemini status</span><span>Billing Support</span>
    <span>Terms of service</span><span>Privacy policy</span>
    <h3>Gemini Nano Banana 3 is now available</h3><button>Try in Playground</button>
    <p>Real-time voice and video with lower latency, proactive video, and an expanded voice catalog.</p>
  </div>`;
  const original = body.innerHTML;
  await render();
  const input = body.querySelector('input');
  assert.equal(input.placeholder, '開始對話，或用自然語言開發應用程式');
  assert.equal(input.value, 'Camera');
  assert.equal(body.querySelector('mat-icon').textContent, 'camera');
  assert.equal(body.querySelector('kbd').textContent, '/build');
  for (const text of ['使用者設定','其他產品','付費服務','服務狀態','帳務支援','服務條款','隱私權政策',
    'Google 雲端硬碟','上傳檔案','錄音','相機','YouTube 影片','範例媒體','Gemini Nano Banana 3 現已推出',
    '在模型試用區試用','即時語音','自然語言','與模型開始對話','搜尋 Gemini API 文件','建立 API 金鑰','查看鍵盤快速鍵']) {
    assert.ok(body.textContent.includes(text), text);
  }
  commands[1]();
  await render();
  assert.match(body.textContent, /用户设置/);
  assert.match(body.textContent, /示例媒体/);
  commands[2]();
  await render();
  assert.equal(body.innerHTML, original);
});

test('app metadata stays intact while card controls and filters translate', async t => {
  const { body, render } = studio(t, '/apps/gallery', `
    <ms-app-card><a href="/apps/example"><h2>Camera</h2><p>Record Audio</p>
      <button>Remix</button><span class="applet-tag">Audio</span></a></ms-app-card>
    <ms-chat-turn>Camera</ms-chat-turn><code>Camera</code><pre>Camera</pre>
    <div contenteditable="true">Camera</div><ms-model-response>Camera</ms-model-response>`);
  await render();
  assert.equal(body.querySelector('button').textContent, '改編');
  assert.equal(body.querySelector('.applet-tag').textContent, '音訊');
  assert.equal(body.querySelector('p').textContent, 'Record Audio');
  assert.equal(body.textContent.match(/Camera/g).length, 6);
});

test('project names, counts, new attributes and SPA navigation', async t => {
  const { body, render, window } = studio(t, '/projects', `
    <table><tr><td><div class="project"><button class="project-table-link">Logs</button></div></td>
    <td><button class="project-table-link api-key-count-button">2 keys</button></td></tr></table>
    <input placeholder="Search for a project"><div>Gemini API Usage</div>`);
  await render();
  assert.equal(body.querySelector('button').textContent, 'Logs');
  assert.equal(body.querySelector('.api-key-count-button').textContent, '2 把金鑰');
  const input = body.querySelector('input');
  assert.equal(input.placeholder, '搜尋專案');
  input.placeholder = 'Camera';
  await render();
  assert.equal(input.placeholder, '相機');
  window.history.pushState({}, '', '/docs');
  body.insertAdjacentHTML('beforeend', '<nav>Overview</nav><code>Overview</code>');
  await render();
  assert.equal(body.querySelector('nav').textContent, '總覽');
  assert.equal(body.querySelector('code').textContent, 'Overview');
  assert.equal(body.querySelector('body > div').textContent, 'Gemini API Usage');
});

test('chart descriptions and pricing retain the original figures', async t => {
  const { body, render, commands } = studio(t, '/usage', `
    <span>Populate data for table, "Bar Requests", on chart, "Total API Requests"</span>
    <div>1,234 projects</div>`);
  await render();
  assert.match(body.textContent, /API 請求總數，請求數長條圖，載入資料表/);
  assert.match(body.textContent, /1,234 個專案/);
  commands[1]();
  await render();
  assert.match(body.textContent, /1,234 个项目/);
  const chat = studio(t, '/prompts/new_chat', '<p>Image output is priced at $40 per 1,000,000 tokens. Output images at 1K (1024x1024px) consume 1100 tokens and are equivalent to $0.044 per image.</p>');
  await chat.render();
  assert.match(chat.body.textContent, /圖片輸出.*\$40.*1K \(1024x1024px\).*1100.*\$0\.044/);
});
