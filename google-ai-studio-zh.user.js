// ==UserScript==
// @name         Google AI Studio 中文介面
// @name:zh-CN   Google AI Studio 中文界面
// @namespace    https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw
// @version      1.0.0
// @description  將 Google AI Studio 常用介面翻譯成繁體中文（台灣）或簡體中文（中國）。
// @description:zh-CN 将 Google AI Studio 常用界面翻译成繁体中文（台湾）或简体中文（中国）。
// @author       ap2332 & Codex
// @license      FSFAP
// @homepageURL  https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw
// @supportURL   https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw/issues
// @downloadURL  https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js
// @updateURL    https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js
// @match        https://aistudio.google.com/*
// @noframes
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

// Copying and distribution of this file, with or without modification,
// are permitted in any medium without royalty. This file is offered as-is,
// without any warranty.

(() => {
  'use strict';

  // 原始介面文字 | 台灣用語 | 中國用語。大小寫及連續空白會正規化。
  const labels = `
Playground|模型試用區|模型试验场
Chat|對話|聊天
New chat|新增對話|新建聊天
New prompt|新增提示詞|新建提示词
Create new prompt|建立提示詞|创建提示词
My prompts|我的提示詞|我的提示词
Prompt history|提示詞記錄|提示词历史
Chat history|對話記錄|聊天记录
Recent prompts|最近的提示詞|最近的提示词
Temporary chat|暫時對話|临时聊天
Stream|即時串流|实时流式传输
Realtime streaming|即時串流|实时流式传输
Live|即時互動|实时互动
Build|建構應用程式|构建应用
Start building|開始建構|开始构建
New app|新增應用程式|新建应用
Your apps|你的應用程式|你的应用
My apps|我的應用程式|我的应用
App gallery|應用程式展示區|应用展示区
Explore the app gallery|瀏覽應用程式展示區|浏览应用展示区
Dashboard|資訊主頁|控制台
Documentation|說明文件|文档
Quickstart|快速入門|快速入门
Pricing|定價|定价
Usage|用量|用量
Usage and billing|用量與帳單|用量和账单
Billing|帳單|账单
Rate limits|速率限制|速率限制
API key|API 金鑰|API 密钥
API keys|API 金鑰|API 密钥
Get API key|取得 API 金鑰|获取 API 密钥
Get an API key|取得 API 金鑰|获取 API 密钥
Create API key|建立 API 金鑰|创建 API 密钥
Copy API key|複製 API 金鑰|复制 API 密钥
Projects|專案|项目
Project|專案|项目
Import project|匯入專案|导入项目
Create project|建立專案|创建项目
All projects|所有專案|所有项目
Created|建立時間|创建时间
Last used|上次使用時間|上次使用时间
Settings|設定|设置
Help|說明|帮助
Help & feedback|說明與意見回饋|帮助和反馈
Send feedback|提供意見回饋|发送反馈
Terms|條款|条款
Privacy|隱私權|隐私
Theme|主題|主题
Appearance|外觀|外观
Dark|深色|深色
Light|淺色|浅色
System|依系統設定|跟随系统
Sign in|登入|登录
Sign out|登出|退出登录
Toggle sidebar|切換側欄|切换侧边栏
Open sidebar|開啟側欄|打开侧边栏
Close sidebar|關閉側欄|关闭侧边栏
Open menu|開啟選單|打开菜单
More options|更多選項|更多选项
Run settings|執行設定|运行设置
Toggle run settings|切換執行設定面板|切换运行设置面板
Model settings|模型設定|模型设置
Select a model|選擇模型|选择模型
Change model|更換模型|更换模型
Search models|搜尋模型|搜索模型
Search API keys|搜尋 API 金鑰|搜索 API 密钥
Compare models|比較模型|比较模型
Compare|比較|对比
Model|模型|模型
Models|模型|模型
System instructions|系統指令|系统指令
Enter system instructions|輸入系統指令|输入系统指令
Enter system instructions...|輸入系統指令…|输入系统指令…
Optional instructions that guide the model's behavior|用來引導模型行為的選填指令|用于引导模型行为的可选指令
Type something...|輸入提示詞…|输入提示词…
Type something…|輸入提示詞…|输入提示词…
Enter a prompt|輸入提示詞|输入提示词
Enter a prompt here|在這裡輸入提示詞|在此输入提示词
Enter a prompt...|輸入提示詞…|输入提示词…
Write a prompt|撰寫提示詞|编写提示词
Start typing a prompt|開始輸入提示詞|开始输入提示词
Describe your app idea|描述你的應用程式構想|描述你的应用创意
Temperature|溫度|温度
Top P|Top P 採樣|Top P 采样
Top K|Top K 採樣|Top K 采样
Thinking|思考|思考
Thinking level|思考層級|思考等级
Thinking budget|思考預算|思考预算
Dynamic thinking|動態思考|动态思考
Output length|輸出長度|输出长度
Maximum output tokens|輸出權杖上限|最大输出令牌数
Max output tokens|輸出權杖上限|最大输出令牌数
Stop sequences|停止序列|停止序列
Media resolution|媒體解析度|媒体分辨率
Safety settings|安全設定|安全设置
Edit safety settings|編輯安全設定|编辑安全设置
Advanced settings|進階設定|高级设置
Reset to default|還原預設值|恢复默认值
Tools|工具|工具
Structured output|結構化輸出|结构化输出
Structured outputs|結構化輸出|结构化输出
Code execution|程式碼執行|代码执行
Function calling|函式呼叫|函数调用
Grounding|以外部資料為依據|接入外部事实来源
Grounding with Google Search|以 Google 搜尋結果為依據|使用 Google 搜索结果作为依据
URL context|網址內容|网址上下文
Google Search|Google 搜尋|Google 搜索
Get code|取得程式碼|获取代码
Copy code|複製程式碼|复制代码
Show code|顯示程式碼|显示代码
Run|執行|运行
Run prompt|執行提示詞|运行提示词
Stop|停止|停止
Stop response|停止回覆|停止回复
Send|送出|发送
Send message|傳送訊息|发送消息
Retry|重試|重试
Regenerate|重新生成|重新生成
Clear chat|清除對話|清空聊天
Delete chat|刪除對話|删除聊天
Rename prompt|重新命名提示詞|重命名提示词
New conversation|新增對話|新建对话
Add files|新增檔案|添加文件
Insert assets|插入素材|插入素材
Upload file|上傳檔案|上传文件
Upload files|上傳檔案|上传文件
Attach files|附加檔案|附加文件
Choose file|選擇檔案|选择文件
Sample prompts|提示詞範例|提示词示例
Prompt gallery|提示詞展示區|提示词展示区
Open in Drive|在雲端硬碟中開啟|在云端硬盘中打开
Share|分享|分享
Save|儲存|保存
Save as|另存新檔|另存为
Cancel|取消|取消
Close|關閉|关闭
Done|完成|完成
Back|返回|返回
Next|下一步|下一步
Continue|繼續|继续
Confirm|確認|确认
OK|確定|确定
Apply|套用|应用
Edit|編輯|编辑
Delete|刪除|删除
Rename|重新命名|重命名
Copy|複製|复制
Copied|已複製|已复制
Copy link|複製連結|复制链接
Download|下載|下载
Search|搜尋|搜索
Clear|清除|清除
Refresh|重新整理|刷新
Preview|預覽|预览
Code|程式碼|代码
Deploy|部署|部署
Publish|發布|发布
Fullscreen|全螢幕|全屏
Generate images|生成圖片|生成图像
Image generation|圖片生成|图像生成
Video gen|影片生成|视频生成
Video generation|影片生成|视频生成
Speech generation|語音生成|语音生成
Generate speech|生成語音|生成语音
Case studies|案例研究|案例研究
Get started|開始使用|开始使用
Read the docs|閱讀說明文件|阅读文档
Try it yourself|親自試用|亲自试用
Try, build and ship with Google's latest AI models|試用 Google 最新的 AI 模型，打造並推出你的應用|试用 Google 最新的 AI 模型，构建并发布你的应用
Try the latest Gemini and Google DeepMind models in the Playground.|在模型試用區體驗最新的 Gemini 與 Google DeepMind 模型。|在模型试验场体验最新的 Gemini 和 Google DeepMind 模型。
Explore the latest models from Google DeepMind|探索 Google DeepMind 最新的模型|探索 Google DeepMind 最新的模型
Build from an app that already works|以可執行的應用程式為起點|从可运行的应用开始构建
Bring your ideas to life|實現你的構想|实现你的创意
Ship with the Gemini API|使用 Gemini API 推出產品|使用 Gemini API 发布产品
Learn as you build|邊建構邊學習|边构建边学习
Featured|精選|精选
Personal websites|個人網站|个人网站
2D & 3D games|2D 與 3D 遊戲|2D 和 3D 游戏
Interactive art|互動藝術|互动艺术
Previous slide|上一張投影片|上一张幻灯片
Next slide|下一張投影片|下一张幻灯片
For tinkerers|適合喜歡探索的人|适合喜欢探索的人
For builders|適合應用開發者|适合应用开发者
For developers|適合程式開發者|适合程序开发者
For learners|適合學習者|适合学习者
  `.trim().split('\n');

  const dictionaries = { 'zh-TW': new Map(), 'zh-CN': new Map() };
  const normalize = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();
  for (const row of labels) {
    const [original, traditional, simplified] = row.split('|');
    dictionaries['zh-TW'].set(normalize(original), traditional);
    dictionaries['zh-CN'].set(normalize(original), simplified);
  }

  const storageKey = 'interfaceLocale';
  let locale = GM_getValue(storageKey, 'zh-TW');
  if (!Object.hasOwn(dictionaries, locale) && locale !== 'original') {
    locale = 'zh-TW';
  }

  // 僅翻譯介面標籤。排除編輯器、對話回合、程式碼與使用者命名的項目。
  const excluded = [
    'script', 'style', 'template', 'iframe', 'svg', 'pre', 'code', 'kbd',
    'ms-icon', 'mat-icon', '.material-icons', '[class*="material-symbols"]',
    '[hidden]', '[translate="no"]',
    'ms-chat-turn', 'ms-prompt-turn', 'ms-model-response', 'ms-text-chunk',
    'ms-chat-turn-content', 'ms-prompt-title', 'ms-prompt-history-list', 'ms-prompt-list-item',
    'ms-app-card', 'ms-markdown', '.markdown', '.monaco-editor', '.cm-editor',
    '.markdown-body', '.chat-message', '.model-response', '.user-message',
    '[data-message-role]', '[data-turn-role]', '[data-author-role]', '[role="log"]',
  ].join(', ');
  const editor = '[contenteditable]:not([contenteditable="false"]), textarea, input, [role="textbox"]';
  const label = [
    'button', 'summary', 'label', 'legend', 'option', 'th', 'h1', 'h2', 'h3', 'h4',
    'h5', 'h6', '[role="heading"]', '[role="button"]', '[role="switch"]',
    '[role="checkbox"]', '[role="tab"]', '[role="menuitem"]', '[role="menuitemradio"]',
    '[role="menuitemcheckbox"]', '[role="option"]', '[role="tooltip"]',
    'mat-slide-toggle', 'mat-checkbox', 'mat-label', 'mat-option',
    '.mat-mdc-tooltip', 'a[href]',
  ].join(', ');
  const dynamicLink = [
    'a[href*="/prompts/"]:not([href*="/prompts/new_"])',
    'a[href*="/apps/"]:not([href*="/apps/bundled/"])',
    'a[href*="drive.google.com"]',
  ].join(', ');
  const attributes = ['aria-label', 'title', 'placeholder', 'aria-placeholder', 'data-placeholder'];
  const placeholderAttributes = new Set(['placeholder', 'aria-placeholder', 'data-placeholder']);
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();

  function translated(value, dictionary) {
    const translation = dictionary?.get(normalize(value));
    if (!translation) return value;
    const start = value.match(/^\s*/)[0];
    const end = value.match(/\s*$/)[0];
    return start + translation + end;
  }

  function translateText(node, dictionary, welcome) {
    const element = node.parentElement;
    const eligible = dictionary && element && !element.closest(editor) &&
      !element.closest(dynamicLink) && (element.closest(label) || (welcome && element.closest('p')));
    const current = node.data;
    const saved = originalText.get(node);
    const original = saved?.applied === current ? saved.original : current;
    const next = eligible ? translated(original, dictionary) : original;
    if (next !== current) node.data = next;
    if (next === original) originalText.delete(node);
    else originalText.set(node, { original, applied: next });
  }

  function translateAttributes(element, dictionary) {
    let saved = originalAttributes.get(element);
    for (const attribute of attributes) {
      const current = element.getAttribute(attribute);
      if (current === null) {
        saved?.delete(attribute);
        continue;
      }
      const previous = saved?.get(attribute);
      const original = previous?.applied === current ? previous.original : current;
      const editable = element.closest(editor);
      const blockedLink = element.closest(dynamicLink);
      const eligible = !blockedLink && (placeholderAttributes.has(attribute)
        ? editable === element : !editable || editable === element);
      const next = eligible ? translated(original, dictionary) : original;
      if (next !== current) element.setAttribute(attribute, next);
      if (next === original) {
        saved?.delete(attribute);
      } else {
        if (!saved) {
          saved = new Map();
          originalAttributes.set(element, saved);
        }
        saved.set(attribute, { original, applied: next });
      }
    }
  }

  function scan(root, dictionary, welcome) {
    if (!root.isConnected) return;
    const element = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (!element || element.closest(excluded)) return;

    if (root.nodeType === Node.TEXT_NODE) {
      translateText(root, dictionary, welcome);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;

    translateAttributes(root, dictionary);
    if (root.matches(editor)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.nodeType === Node.ELEMENT_NODE && node.matches(excluded)
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) translateText(node, dictionary, welcome);
      else translateAttributes(node, dictionary);
    }
  }

  // 說明文件、案例與行銷內頁有自己的內容與語系。
  function supportedPage(path) {
    return !/^\/(?:docs|case-studies|models|live-api|managed-agents|vibe-code)(?:\/|$)/.test(path);
  }

  const pending = new Set();
  let frame = null;
  let lastPath;

  function enqueue(node) {
    pending.add(node);
    if (frame === null) frame = requestAnimationFrame(flush);
  }

  function collect(records) {
    for (const record of records) {
      if (record.type === 'childList') {
        for (const node of record.addedNodes) enqueue(node);
      } else {
        enqueue(record.target);
      }
    }
  }

  const observer = new MutationObserver(collect);
  const observerOptions = {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: attributes,
  };

  function flush() {
    collect(observer.takeRecords());
    observer.disconnect();
    try {
      const path = location.pathname;
      const supported = supportedPage(path);
      if (path !== lastPath) {
        pending.add(document.documentElement);
        lastPath = path;
      }
      const dictionary = supported ? dictionaries[locale] : undefined;
      const welcome = path === '/' || path === '/welcome';
      for (const node of pending) {
        // 若父節點已排定掃描，便不需再掃描同一個子樹。
        let ancestor = node.parentNode;
        while (ancestor && !pending.has(ancestor)) ancestor = ancestor.parentNode;
        if (!ancestor) scan(node, dictionary, welcome);
      }
    } finally {
      pending.clear();
      frame = null;
      observer.observe(document.documentElement, observerOptions);
    }
  }

  GM_registerMenuCommand('繁體中文（台灣）', () => setLocale('zh-TW'));
  GM_registerMenuCommand('简体中文（中国）', () => setLocale('zh-CN'));
  GM_registerMenuCommand('原始介面 / 原始界面', () => setLocale('original'));

  function setLocale(next) {
    GM_setValue(storageKey, next);
    locale = next;
    enqueue(document.documentElement);
  }

  observer.observe(document.documentElement, observerOptions);
  window.addEventListener('popstate', () => enqueue(document.documentElement));
  enqueue(document.documentElement);
})();
