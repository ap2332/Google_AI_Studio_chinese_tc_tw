// ==UserScript==
// @name         Google AI Studio 中文介面
// @name:zh-CN   Google AI Studio 中文界面
// @namespace    https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw
// @version      1.0.4
// @description  將 Google AI Studio 常用介面翻譯成繁體中文（台灣）或簡體中文（中國）。
// @description:zh-CN 将 Google AI Studio 常用界面翻译成繁体中文（台湾）或简体中文（中国）。
// @author       ap2332 & Codex
// @license      MIT-0 OR 0BSD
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

// Licensed under MIT-0 OR 0BSD. See LICENSE-mit-0.md or LICENSE-0bsd.md.
// https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw/blob/main/LICENSE-mit-0.md
// https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw/blob/main/LICENSE-0bsd.md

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
History|記錄|历史记录
Gallery|展示區|展示区
Learn more|瞭解詳情|了解详情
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
Open navigation menu|開啟導覽選單|打开导航菜单
Skip to main content|跳到主要內容|跳转到主要内容
What's new|最新消息|最新动态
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
Start typing a prompt to see what our models can do|輸入提示詞，看看模型能做什麼|输入提示词，看看模型能做什么
Optional tone and style instructions for the model|可選填給模型的回覆語氣與風格指令|可选填给模型的回复语气和风格指令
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
Search (Ctrl /)|搜尋（Ctrl /）|搜索（Ctrl /）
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

  // Google AI Studio 也以一般元素呈現側欄分組、設定和空白對話的介紹。
  // 在工作區範圍內比對完整字串，讓這些元素也能套用詞表。
  const workspaceLabels = `
Explore|探索|探索
Build|建構|构建
Manage|管理|管理
History|記錄|历史记录
Gallery|展示區|展示区
Build with Gemini 4 Hydrogen|使用 Gemini 4 Hydrogen 開發|使用 Gemini 4 Hydrogen 构建应用
Build with Gemini 4 Carbon|使用 Gemini 4 Carbon 開發|使用 Gemini 4 Carbon 构建应用
Build with Gemini 4 Neon|使用 Gemini 4 Neon 開發|使用 Gemini 4 Neon 构建应用
Build with|使用|使用
Cutting-edge intelligence, with speed and efficiency for everyday coding and agentic workflows.|為日常程式開發與代理工作流程提供先進的智慧、高速的處理與高效率。|为日常编程与智能体工作流提供先进的智能、高速的处理与高效率。
Review my code before I ship it|發布前幫我審查程式碼|发布前帮我审查代码
Find the errors in my hospital bill|找出我的醫院帳單有哪些錯誤|找出我的医院账单有哪些错误
Should my next car be an EV or a hybrid|我的下一台車該選電動車還是油電車|我的下一辆车该选电动车还是混合动力车
Spot the red flags in my apartment lease|找出我租屋合約裡需要留意的條款|找出我的租房合同中需要留意的条款
Learn more|瞭解詳情|了解详情
Interactive Data Dashboard|互動式資料儀表板|交互式数据仪表板
E-commerce Landing Page|電商登陸頁|电商落地页
Event Landing Page|活動登陸頁|活动落地页
Unlock Gemini 4 Neon|解鎖 Gemini 4 Neon|解锁 Gemini 4 Neon
Access to higher quota, our latest models, and more.|享有更高的使用配額、最新的模型與其他功能。|享有更高的使用配额、最新的模型及其他功能。
An efficient model with cutting-edge intelligence for fast, dependable execution across coding, agentic workflows, and multimodal knowledge work.|兼具效率與先進智慧的模型，可快速、可靠地處理程式開發、代理工作流程與多模態知識工作。|兼具效率和先进智能的模型，可快速、可靠地处理编程、智能体工作流和多模态知识工作。
Optional tone and style instructions for the model|可選填給模型的回覆語氣與風格指令|可选填给模型的回复语气和风格指令
Start typing a prompt to see what our models can do|輸入提示詞，看看模型能做什麼|输入提示词，看看模型能做什么
High|高|高
Medium|中|中
Low|低|低
Minimal|最低|最低
Tools|工具|工具
Structured output|結構化輸出|结构化输出
Structured outputs|結構化輸出|结构化输出
Code execution|程式碼執行|代码执行
Function calling|函式呼叫|函数调用
Grounding with Google Search|以 Google 搜尋結果為依據|使用 Google 搜索结果作为依据
Source:|來源：|来源：
Source|來源|来源
Google Search|Google 搜尋|Google 搜索
URL context|網址內容|网址上下文
Advanced settings|進階設定|高级设置
Thinking level|思考層級|思考等级
Thinking budget|思考預算|思考预算
Temperature|溫度|温度
Top P|Top P 採樣|Top P 采样
Top K|Top K 採樣|Top K 采样
Media resolution|媒體解析度|媒体分辨率
Output length|輸出長度|输出长度
Safety settings|安全設定|安全设置
Show thinking|顯示思考過程|显示思考过程
Notifications|通知|通知
  `.trim().split('\n');

  const normalize = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();

  function makeDictionary(rows) {
    const dictionaries = { 'zh-TW': new Map(), 'zh-CN': new Map() };
    for (const row of rows) {
      const [original, traditional, simplified] = row.split('|');
      const key = normalize(original);
      dictionaries['zh-TW'].set(key, traditional);
      dictionaries['zh-CN'].set(key, simplified);
    }
    return dictionaries;
  }

  const dictionaries = makeDictionary(labels);
  const workspaceDictionaries = makeDictionary(workspaceLabels);

  const promptDictionary = makeDictionary(`
Share prompt|分享提示詞|分享提示词
Prompts to try|試試這些提示詞|试试这些提示词
Previous apps|上一組應用程式|上一组应用
Next apps|下一組應用程式|下一组应用
App pages|應用程式分頁|应用分页
Insert images, videos, audio, or files|插入圖片、影片、音訊或檔案|插入图片、视频、音频或文件
No API key selected|尚未選取 API 金鑰|尚未选取 API 密钥
Open tools menu|開啟工具選單|开启工具菜单
Remove Grounding with Google Search|移除 Google 搜尋依據|移除 Google 搜索依据
Speech to text|語音轉文字|语音转文字
Reset default settings|還原預設設定|还原默认设置
Close run settings panel|關閉執行設定面板|关闭运行设置面板
Expand or collapse tools|展開或收合工具|展开或收起工具
Edit JSON schema|編輯 JSON 結構定義|编辑 JSON 结构定义
Edit function declarations|編輯函式宣告|编辑函数宣告
Browse the url context|瀏覽網址內容|浏览网址内容
Expand or collapse advanced settings|展開或收合進階設定|展开或收起进阶设置
End Tokens|結束權杖|结束令牌
Use Google Search|使用 Google 搜尋|使用 Google 搜索
Send prompt (Ctrl + Enter) Append to prompt (Alt + Enter)|送出提示詞（Ctrl + Enter）附加至提示詞（Alt + Enter）|送出提示词（Ctrl + Enter）附加至提示词（Alt + Enter）
Get SDK code to chat with Gemini|取得與 Gemini 對話的 SDK 程式碼|取得与 Gemini 对话的 SDK 代码
Developer docs|開發人員文件|开发人员文档
API pricing per 1M tokens. Usage in AI Studio UI is free of charge when no API key is selected|每百萬個權杖的 API 價格。未選取 API 金鑰時，使用 AI Studio 介面不收費。|每百万个令牌的 API 价格。未选取 API 密钥时，使用 AI Studio 界面不收费。
API pricing per 1M tokens. Audio tokens correspond to 25 tokens per second of audio. Usage in AI Studio UI is free of charge when no API key is selected|每百萬個權杖的 API 價格。每秒音訊相當於 25 個權杖。未選取 API 金鑰時，使用 AI Studio 介面不收費。|每百万个令牌的 API 价格。每秒音频相当于 25 个令牌。未选取 API 密钥时，使用 AI Studio 界面不收费。
API pricing per 1M tokens.|每百萬個權杖的 API 價格。|每百万个令牌的 API 价格。
Optimizes for latency|優先降低延遲|优先降低延迟
A balanced choice for general purpose use and solid quality|兼顧一般用途與回應品質|兼顾一般用途与回应品质
(Recommended) Maximizes reasoning depth|（建議）最大化推理深度|（建议）最大化推理深度
Even more reasoning depth for complex tasks|為複雜任務提供更深入的推理|为复杂任务提供更深入的推理
Set the thinking level|設定思考層級|设置思考层级
Generate structured outputs|產生結構化輸出|产生结构化输出
Lets Gemini use code to solve complex tasks|讓 Gemini 使用程式碼解決複雜任務|让 Gemini 使用代码解决复杂任务
Lets you define functions that Gemini can call This tool is not compatible with the current active tools.|定義 Gemini 可呼叫的函式。此工具與目前啟用的工具不相容。|定义 Gemini 可调用的函数。此工具与目前启用的工具不相容。
Higher resolutions may provide better understanding but use more tokens.|較高的解析度有助於理解內容，但會使用更多權杖。|较高的分辨率有助于理解内容，但会使用更多令牌。
Adjust harmful response settings|調整有害回應設定|调整有害回应设置
Truncate response including and after string|移除指定字串及其後的所有回應內容|移除指定字符串及其后的所有回复内容
Maximum number of tokens in response|回應的權杖數上限|回复的令牌数上限
Already in a new chat|已在新對話中|已在新对话中
Moves to Google Drive Trash (Permanently deleted after 30 days)|移至 Google 雲端硬碟垃圾桶（30 天後永久刪除）|移至 Google 云端硬盘垃圾桶（30 天后永久删除）
Show conversation without markdown formatting|不使用 Markdown 格式顯示對話|不使用 Markdown 格式显示对话
You need to create and run a prompt in order to share it|必須先建立並執行提示詞才能分享|必须先创建并运行提示词才能分享
Compare mode|比較模式|比较模式
Lets you define functions that Gemini can call|定義 Gemini 可呼叫的函式|定义 Gemini 可调用的函数
Model selection|選擇模型|选择模型
Search for a model or agent|搜尋模型或代理|搜索模型或智能体
Search for a model or agent...|搜尋模型或代理…|搜索模型或智能体…
All|全部|全部
Images|圖片|图像
Video|影片|视频
Audio|音訊|音频
Music|音樂|音乐
New|新推出|新推出
Paid|付費|付费
Free|免費|免费
Frontier-level intelligence with fast end-to-end task completion across complex software engineering, analytical, and science workflows.|具備前沿智慧，可快速完成複雜的軟體工程、分析與科學工作流程。|具备前沿智能，可快速完成复杂的软件工程、分析和科学工作流。
An efficient model with cutting-edge intelligence for fast, dependable execution across coding, agentic workflows, and multimodal knowledge work.|兼具效率與先進智慧的模型，可快速、可靠地處理程式開發、代理工作流程與多模態知識工作。|兼具效率和先进智能的模型，可快速、可靠地处理编程、智能体工作流和多模态知识工作。
Our most intelligent frontier model built for sustained long-horizon agentic tasks across coding, knowledge work, and science.|我們最智慧的前沿模型，專為程式開發、知識工作及科學領域中需要長時間執行的代理任務打造。|我们最智能的前沿模型，专为编程、知识工作和科学领域中需要长时间执行的智能体任务打造。
Input:|輸入：|输入：
Output:|輸出：|输出：
Release date:|發布日期：|发布日期：
Default|預設|默认
Add stop sequence|新增停止序列|添加停止序列
Add stop...|新增停止序列…|添加停止序列…
Add stop…|新增停止序列…|添加停止序列…
Up to|上限為|上限为
  `.trim().split('\n'));

  const billingDictionary = makeDictionary(`
Gemini 4 Neon needs a Google AI plan or a Gemini API key.|使用 Gemini 4 Neon 需要訂閱 Google AI 方案或取得 Gemini API 金鑰。|使用 Gemini 4 Neon 需要订阅 Google AI 方案或获取 Gemini API 密钥。
Do more in AI Studio|在 AI Studio 中使用更多功能|在 AI Studio 中使用更多功能
Google AI plan · Monthly subscription|Google AI 方案 · 月訂閱|Google AI 方案 · 按月订阅
Google AI plan|Google AI 方案|Google AI 方案
Monthly subscription|月訂閱|按月订阅
Higher plan limits in AI Studio|AI Studio 提供更高的方案用量上限|AI Studio 提供更高的方案用量上限
Higher plan limits|更高的方案用量上限|更高的方案用量上限
in AI Studio|適用於 AI Studio|适用于 AI Studio
Premium models like Nano Banana and Omni|使用 Nano Banana、Omni 等進階模型|使用 Nano Banana、Omni 等高级模型
Premium models|進階模型|高级模型
like Nano Banana and Omni|例如 Nano Banana 和 Omni|例如 Nano Banana 和 Omni
More from Google Gemini App, Flow, Gemini Notebook|使用 Gemini App、Flow 和 Gemini Notebook 等更多 Google 服務|使用 Gemini App、Flow 和 Gemini Notebook 等更多 Google 服务
More from Google|更多 Google 服務|更多 Google 服务
One monthly price simple and predictable|每月固定費用，容易掌握支出|每月固定费用，便于掌握支出
One monthly price|每月固定費用|每月固定费用
simple and predictable|支出簡單明瞭|支出清晰可预期
Get a Google AI plan|訂閱 Google AI 方案|订阅 Google AI 方案
Build with Gemini anywhere|在各種環境中使用 Gemini 開發|在各种环境中使用 Gemini 开发
Gemini API key · Pay as you go|Gemini API 金鑰 · 按用量計費|Gemini API 密钥 · 按量付费
Gemini API key|Gemini API 金鑰|Gemini API 密钥
Pay as you go|按用量計費|按量付费
Same key, everywhere AI Studio and your own apps|在 AI Studio 與自有應用程式中共用一組金鑰|在 AI Studio 和自有应用中共用一组密钥
Same key, everywhere|共用同一組金鑰|共用同一组密钥
AI Studio and your own apps|適用於 AI Studio 與你的應用程式|适用于 AI Studio 和你的应用
Every model & agent Gemini Live and Antigravity Agent|使用所有模型與代理，包括 Gemini Live 和 Antigravity Agent|使用所有模型和智能体，包括 Gemini Live 和 Antigravity Agent
Every model & agent|所有模型與代理|所有模型和智能体
Gemini Live and Antigravity Agent|Gemini Live 和 Antigravity Agent|Gemini Live 和 Antigravity Agent
Higher rate limits that scale with your API usage tier|更高的速率限制，並隨 API 用量級別提高|更高的速率限制，并随 API 用量等级提高
Higher rate limits|更高的速率限制|更高的速率限制
that scale with your API usage tier|隨 API 用量級別提高|随 API 用量等级提高
Built for production with paid-tier service terms|適用於正式營運環境，採用付費級別服務條款|适用于生产环境，采用付费级别服务条款
Built for production|適用於正式營運環境|适用于生产环境
with paid-tier service terms|適用付費級別服務條款|适用付费级别服务条款
Set up API billing|設定 API 帳單|设置 API 结算
  `.trim().split('\n'));

  const historyDictionary = makeDictionary(`
Select library view|選擇資源庫檢視方式|选择资源库视图
Open in Drive|在雲端硬碟中開啟|在云端硬盘中开启
Search|搜尋|搜索
Click to clear search query|點選以清除搜尋內容|点选以清除搜索内容
Create new chat prompt|建立新的對話提示詞|创建新的对话提示词
All|全部|全部
My files|我的檔案|我的文件
Shared|已分享|已共享
Name|名稱|名称
Updated|更新時間|更新时间
You don't have any prompts yet.|你目前沒有提示詞。|你目前没有提示词。
You don’t have any prompts yet.|你目前沒有提示詞。|你目前没有提示词。
New chat prompt|新增對話提示詞|新建聊天提示词
  `.trim().split('\n'));

  const appsDictionary = makeDictionary(`
Animate Google AI Studio logo|播放 Google AI Studio 標誌動畫|播放 Google AI Studio 标志动画
What do you want to build today?|今天想建構什麼？|今天想构建什么？
Add attachment|新增附件|添加附件
Surprise me|給我驚喜|给我惊喜
Voice input|語音輸入|语音输入
Instructions|指令|指令
Cloud SQL & Auth|Cloud SQL 與驗證|Cloud SQL 与验证
Create editable layers|建立可編輯的圖層|创建可编辑的图层
Filter apps|篩選應用程式|筛选应用
Select mode|選擇模式|选择模式
Suggest an app|推薦一個應用程式構想|推荐一个应用构想
Send prompt|送出提示詞|送出提示词
No changes to save|沒有需要儲存的變更|没有需要保存的更改
Remix this app|改編這個應用程式|改编这个应用
Create a native app with Kotlin and the Android SDK|使用 Kotlin 和 Android SDK 建立原生應用程式|使用 Kotlin 和 Android SDK 创建原生应用
Generate editable SVG layers with Nano Banana 3|使用 Nano Banana 3 產生可編輯的 SVG 圖層|使用 Nano Banana 3 产生可编辑的 SVG 图层
Fast, free checks, sorting & scoring with Gemini Decisions|使用 Gemini Decisions 免費快速檢查、排序和評分|使用 Gemini Decisions 免费快速检查、排序和评分
Real-time speech translation in 70+ languages|即時翻譯 70 多種語言的語音|实时翻译 70 多种语言的语音
Interactive real-time video worlds with Genie 4|使用 Genie 4 建立可即時互動的影片世界|使用 Genie 4 创建可实时互动的视频世界
Add maps, routes, real-world places, and more|加入地圖、路線、真實地點等資訊|加入地图、路线、真实地点等信息
Interactive games with physics and controls|具備物理模擬和操控功能的互動遊戲|具备物理模拟和操控功能的互动游戏
Read & summarize PDFs, Word, Excel, and slides|閱讀並摘要 PDF、Word、Excel 和簡報|阅读并摘要 PDF、Word、Excel 和简报
In-depth cited web research reports with Gemini|使用 Gemini 深入研究網路資料並產生附引文的報告|使用 Gemini 深入研究网络数据并产生附引文的报告
Search text, photos & audio by meaning with Gemini|使用 Gemini 依語意搜尋文字、相片和音訊|使用 Gemini 依语意搜索文字、相片和音频
Interactive 3D scenes with Three.js|使用 Three.js 建立互動式 3D 場景|使用 Three.js 创建互动式 3D 场景
Create a spatial WebXR app with XR Blocks|使用 XR Blocks 建立 WebXR 空間應用程式|使用 XR Blocks 创建 WebXR 空间应用
Access Drive files and folders|存取雲端硬碟的檔案和資料夾|存取云端硬盘的文件和文件夹
Transform your spreadsheet data|轉換試算表資料|转换电子表格数据
Manage emails with code|使用程式碼管理電子郵件|使用代码管理电子邮件
Create & manage events|建立及管理活動|创建及管理活动
Build custom Google Docs workflows|自訂 Google 文件工作流程|自定义 Google 文档工作流程
Integrate your slide decks|整合簡報|整合简报
Create and manage tasks|建立及管理工作|创建及管理工作
Read and summarize Chat spaces|閱讀並摘要 Chat 聊天室內容|阅读并摘要 Chat 聊天室内容
Collect responses simply & effectively|輕鬆有效地收集回覆|轻松有效地收集回复
Organize ideas and notes|整理構想和筆記|整理构想和笔记
Streamline video meeting workflows|簡化視訊會議流程|简化视频会议流程
Sync & manage your contacts|同步及管理聯絡人|同步及管理联络人
Natural-sounding speech & dialogue with Gemini TTS|使用 Gemini TTS 產生自然的語音和對話|使用 Gemini TTS 产生自然的语音和对话
AI music generation with Lyria|使用 Lyria 生成 AI 音樂|使用 Lyria 生成 AI 音乐
Firestore & Auth with Firebase|使用 Firebase 的 Firestore 和驗證服務|使用 Firebase 的 Firestore 和验证服务
PostgreSQL database with Cloud SQL|使用 Cloud SQL 的 PostgreSQL 資料庫|使用 Cloud SQL 的 PostgreSQL 数据库
Real-time voice with the Gemini Live API|透過 Gemini Live API 進行即時語音對話|透过 Gemini Live API 进行实时语音对话
Turn images into cinematic video with Gemini Omni Flash|使用 Gemini Omni Flash 將圖片轉成電影質感的影片|使用 Gemini Omni Flash 将图片转成电影质感的视频
Access real-time info with Search Grounding|透過 Google 搜尋取得即時資訊|透过 Google 搜索取得实时信息
Access real-time info with Maps Grounding|透過 Google 地圖取得即時資訊|透过 Google 地图取得实时信息
Studio-quality 4K images with Nano Banana 3|使用 Nano Banana 3 生成專業品質的 4K 圖片|使用 Nano Banana 3 生成专业品质的 4K 图片
The best Gemini model is chosen automatically|自動選用最合適的 Gemini 模型|自动选用最合适的 Gemini 模型
Context-aware chat powered by Gemini|使用 Gemini 進行能理解上下文的對話|使用 Gemini 进行能理解上下文的对话
Text-to-video generation with Gemini Omni Flash|使用 Gemini Omni Flash 將文字轉成影片|使用 Gemini Omni Flash 将文字转成视频
Choose exact image aspect ratios|精確指定圖片長寬比|精确指定图片长宽比
Upload & understand images with Gemini 4 Neon|使用 Gemini 4 Neon 上傳並理解圖片|使用 Gemini 4 Neon 上传并理解图片
Lightning-fast responses with Gemini 3.5 Flash-Lite|使用 Gemini 3.5 Flash-Lite 快速回應|使用 Gemini 3.5 Flash-Lite 快速回应
Summarize & extract info from video with Gemini 4 Neon|使用 Gemini 4 Neon 摘要影片並擷取資訊|使用 Gemini 4 Neon 摘要视频并撷取信息
Live & file audio transcription with Gemini 3.5 Transcribe|使用 Gemini 3.5 Transcribe 轉錄即時語音與音訊檔案|使用 Gemini 3.5 Transcribe 转录实时语音与音频文件
Extended reasoning for complex queries with Gemini 4 Carbon|使用 Gemini 4 Carbon 深入推理複雜問題|使用 Gemini 4 Carbon 深入推理复杂问题
Build with Gemini 4 Hydrogen|使用 Gemini 4 Hydrogen 開發|使用 Gemini 4 Hydrogen 开发
Build with Gemini 4 Carbon|使用 Gemini 4 Carbon 開發|使用 Gemini 4 Carbon 开发
Build with Gemini Managed Agents API|使用 Gemini 代管代理 API 開發|使用 Gemini 托管智能体 API 开发
Nano Banana 2 Lite and Gemini Omni Flash|Nano Banana 2 Lite 與 Gemini Omni Flash|Nano Banana 2 Lite 与 Gemini Omni Flash
New Build experience & Gemini 3.1 Pro|全新建構體驗與 Gemini 3.1 Pro|全新构建体验与 Gemini 3.1 Pro
Create tracks with Lyria 3.5|使用 Lyria 3.5 創作樂曲|使用 Lyria 3.5 创作音乐
Design with Nano Banana 2|使用 Nano Banana 2 設計|使用 Nano Banana 2 设计
Beautiful landing pages|精美的到達網頁|精美的落地页
Studio-quality image generation & editing|專業品質的圖片生成與編輯|专业品质的图片生成与编辑
Search gallery|搜尋展示區|搜索展示区
GenMedia|生成式媒體|生成式媒体
Multimodal understanding|多模態理解|多模态理解
Tools and MCP|工具與 MCP|工具与 MCP
Code gen|程式碼生成|代码生成
Developer quickstarts|開發人員快速入門|开发人员快速入门
Data Visualization|資料視覺化|数据视觉化
Audio Generation|音訊生成|音频生成
Audio|音訊|音频
3D Games|3D 遊戲|3D 游戏
Interactive|互動式|互动式
Gaming|遊戲|游戏
AI-powered Game|AI 驅動的遊戲|AI 驱动的游戏
3D Building|3D 建築|3D 建筑
Productivity|生產力|生产力
Website|網站|网站
App Template|應用程式範本|应用范本
Image to video|圖片轉影片|图片转视频
Mobile|行動裝置|行动装置
Creative|創意|创意
Multimodal|多模態|多模态
Multiplayer|多人遊戲|多人游戏
Music generation|音樂生成|音乐生成
Research Visualization|研究視覺化|研究视觉化
Design and typography|設計與排版|设计与排版
World knowledge|世界知識|世界知识
Text rendering|文字算繪|文字算绘
Infographics|資訊圖表|信息图表
Creative composition|創意構圖|创意构图
Immersive Games & 3D Worlds|沉浸式遊戲與 3D 世界|沉浸式游戏与 3D 世界
Tool calling|工具呼叫|工具调用
Apps|應用程式|应用
Available on Google AI Pro & Ultra|Google AI Pro 和 Ultra 方案適用|适用于 Google AI Pro 和 Ultra 方案
Generation mode|生成模式|生成模式
Default|預設|默认
Remix|改編|改编
Create a game|建立遊戲|创建游戏
Analyze docs & files|分析文件與檔案|分析文档和文件
Run deep research|執行深度研究|开展深度研究
Smart search & match|智慧搜尋與配對|智能搜索与匹配
Three.js 3D scenes|Three.js 3D 場景|Three.js 3D 场景
Build an XR Blocks app|建立 XR Blocks 應用程式|创建 XR Blocks 应用
Google Drive|Google 雲端硬碟|Google 云端硬盘
Google Sheets|Google 試算表|Google 表格
Google Calendar|Google 日曆|Google 日历
Google Docs|Google 文件|Google 文档
Google Slides|Google 簡報|Google 幻灯片
Google Tasks|Google 待辦事項|Google 任务
Google Forms|Google 表單|Google 表单
Contacts|聯絡人|联系人
Convert text to speech|將文字轉成語音|将文本转换为语音
Generate music|生成音樂|生成音乐
Add database and auth|加入資料庫和身分驗證|添加数据库和身份验证
Add a SQL database|加入 SQL 資料庫|添加 SQL 数据库
Create & edit images|建立與編輯圖片|创建和编辑图像
Add voice conversations|加入語音對話|添加语音对话
Animate images into video|將圖片製作成影片|将图像制作成视频
Use Google Search data|使用 Google 搜尋資料|使用 Google 搜索数据
Use Google Maps data|使用 Google 地圖資料|使用 Google 地图数据
Generate high-quality images|生成高品質圖片|生成高质量图像
Add Gemini intelligence|加入 Gemini 智慧功能|添加 Gemini 智能功能
Add a Gemini chatbot|加入 Gemini 聊天機器人|添加 Gemini 聊天机器人
Generate video from text|從文字生成影片|从文本生成视频
Control image aspect ratios|調整圖片長寬比|调整图像宽高比
Analyze images|分析圖片|分析图像
Add low-latency responses|加入低延遲回覆|添加低延迟响应
Analyze video content|分析影片內容|分析视频内容
Transcribe audio|轉錄音訊|转录音频
Enable high thinking|啟用高思考層級|启用高思考等级
Gemini 4 Neon is here|Gemini 4 Neon 現已推出|Gemini 4 Neon 现已推出
Build your ideas with Gemini|實現你的構想（使用 Gemini）|实现你的创意（使用 Gemini）
Describe an app and let Gemini do the rest|描述你想做的應用程式，其餘交給 Gemini|描述你想做的应用，其余交给 Gemini
Default mode|預設模式|默认模式
I'm feeling lucky|試試手氣|手气不错
I’m feeling lucky|試試手氣|手气不错
Build an Android app|建立 Android 應用程式|构建 Android 应用
Sort, score & decide|排序、評分與決策|排序、评分与决策
Live translation|即時翻譯|实时翻译
Create playable worlds|建立可遊玩的世界|创建可游玩的世界
Google Maps|Google 地圖|Google 地图
Shared with me|與我分享|与我共享
Gallery apps|展示區應用程式|展示区应用
Browse all|瀏覽全部|浏览全部
By you|由你建立|由你创建
Recents|最近使用|最近使用
By others|由他人建立|由他人创建
Search for an app|搜尋應用程式|搜索应用
No apps yet. As you build and view apps, they'll appear here.|目前沒有應用程式。你建立或瀏覽的應用程式會顯示在這裡。|目前没有应用。你创建或浏览的应用会显示在这里。
No apps yet. As you build and view apps, they’ll appear here.|目前沒有應用程式。你建立或瀏覽的應用程式會顯示在這裡。|目前没有应用。你创建或浏览的应用会显示在这里。
Search across hundreds of apps created using Gemini models on AI Studio...|搜尋數百個在 AI Studio 使用 Gemini 模型建立的應用程式…|搜索数百个在 AI Studio 使用 Gemini 模型创建的应用…
Search across hundreds of apps created using Gemini models on AI Studio…|搜尋數百個在 AI Studio 使用 Gemini 模型建立的應用程式…|搜索数百个在 AI Studio 使用 Gemini 模型创建的应用…
All apps|所有應用程式|所有应用
App & Website Templates|應用程式與網站範本|应用和网站模板
Managed Agents|代管代理|托管智能体
Games and Visualizations|遊戲與視覺化|游戏与可视化
Games and Visualization|遊戲與視覺化|游戏与可视化
Frontier-level intelligence with a significant improvement in task completion time.|具備前沿智慧，可大幅縮短完成任務所需的時間。|具备前沿智能，可显著缩短完成任务所需的时间。
Build with Gemini 4 Neon|使用 Gemini 4 Neon 開發|使用 Gemini 4 Neon 构建应用
Build a habit tracker with streaks and daily reminders|建立能記錄連續達成天數並提供每日提醒的習慣追蹤工具|构建可记录连续达标天数并提供每日提醒的习惯追踪工具
  `.trim().split('\n'));

  const appEmptyDictionary = makeDictionary([
    'No apps yet|目前沒有應用程式|目前没有应用',
    'Build your first app or explore the Gallery for inspiration.|建立你的第一個應用程式，或瀏覽展示區尋找靈感。|创建你的第一个应用，或浏览展示区寻找灵感。',
    'Create an app|建立應用程式|创建应用',
    'Browse Gallery|瀏覽展示區|浏览展示区',
  ]);

  const rateDictionary = makeDictionary(`
Gemini API Rate Limit|Gemini API 速率限制|Gemini API 速率限制
Time Range|時間範圍|时间范围
Last Hour|最近 1 小時|最近 1 小时
1 Day|最近 1 天|最近 1 天
7 Days|最近 7 天|最近 7 天
28 Days|最近 28 天|最近 28 天
90 Days|最近 90 天|最近 90 天
This Month|本月|本月
Rate limits by model|各模型的速率限制|各模型的速率限制
All models|所有模型|所有模型
Compare tiers|比較用量級別|比较用量等级
Category|類別|类别
RPM|每分鐘請求數（RPM）|每分钟请求数（RPM）
TPM|每分鐘輸入權杖數（TPM）|每分钟输入令牌数（TPM）
RPD|每日請求數（RPD）|每日请求数（RPD）
Live API|即時互動 API|实时互动 API
Unlimited|無上限|无上限
See more|顯示更多|展开更多
See less|收合|收起
Peak usage trends|尖峰用量趨勢|峰值用量趋势
Peak requests per minute (RPM)|每分鐘請求數峰值（RPM）|每分钟请求数峰值（RPM）
Peak input tokens per minute (TPM)|每分鐘輸入權杖數峰值（TPM）|每分钟输入令牌数峰值（TPM）
Peak requests per day (RPD)|每日請求數峰值（RPD）|每日请求数峰值（RPD）
Peak requests per minute|每分鐘請求數峰值|每分钟请求数峰值
Peak input tokens per minute|每分鐘輸入權杖數峰值|每分钟输入令牌数峰值
Peak requests per day|每日請求數峰值|每日请求数峰值
No data available|目前沒有資料|暂无数据
Limit|上限|上限
Below limit|低於上限|低于上限
Free tier|免費級別|免费等级
Free tier (Current)|免費級別（目前）|免费等级（当前）
Tier 1|級別 1|等级 1
Tier 2|級別 2|等级 2
Tier 3|級別 3|等级 3
Current|目前|当前
Usage data may take up to 15 minutes to update.|用量資料最多可能需要 15 分鐘才會更新。|用量数据最多可能需要 15 分钟才会更新。
Usage includes context caching and video understanding|用量包含情境快取與影片理解|用量包含上下文缓存和视频理解
Reset chart|重設圖表|重置图表
Rate limits documentation|速率限制說明文件|速率限制文档
Search grounding|以搜尋結果為依據|使用搜索结果作为依据
Map grounding|以地圖資料為依據|使用地图数据作为依据
Search Grounding Requests per model family|各模型系列使用搜尋資料的請求數|各模型系列使用搜索数据的请求数
Map Grounding Requests per model|各模型使用地圖資料的請求數|各模型使用地图数据的请求数
Line|折線|折线
  `.trim().split('\n'));

  const apiDictionary = makeDictionary(`
Can't find your API keys here?|找不到你的 API 金鑰嗎？|找不到你的 API 密钥？
Can’t find your API keys here?|找不到你的 API 金鑰嗎？|找不到你的 API 密钥？
This list only shows API keys for projects imported into Google AI Studio. Import other projects to manage their associated API Keys. You can also create a new API Key above.|此清單只顯示已匯入 Google AI Studio 的專案所使用的 API 金鑰。若要管理其他專案的金鑰，請先匯入該專案。你也可以在上方建立新的 API 金鑰。|此列表仅显示已导入 Google AI Studio 的项目所使用的 API 密钥。如需管理其他项目的密钥，请先导入该项目。你也可以在上方创建新的 API 密钥。
This list only shows API keys for projects imported into Google AI Studio.|此清單只顯示已匯入 Google AI Studio 的專案所使用的 API 金鑰。|此列表仅显示已导入 Google AI Studio 的项目所使用的 API 密钥。
Import other projects to manage their associated API Keys.|若要管理其他專案的金鑰，請先匯入該專案。|如需管理其他项目的密钥，请先导入该项目。
You can also create a new API Key above.|你也可以在上方建立新的 API 金鑰。|你也可以在上方创建新的 API 密钥。
Import projects|匯入專案|导入项目
  `.trim().split('\n'));

  const chromeDictionary = makeDictionary(`
View more actions|查看更多操作|查看更多操作
Drop files here|將檔案拖放到這裡|将文件拖放到这里
Scroll left|向左捲動|向左滚动
Scroll right|向右捲動|向右滚动
Sort|排序|排序
Drive|Google 雲端硬碟|Google 云端硬盘
Record Audio|錄音|录音
Camera|相機|相机
YouTube Video|YouTube 影片|YouTube 视频
Sample Media|範例媒體|示例媒体
Start recording|開始錄音|开始录音
Stop recording|停止錄音|停止录音
Take photo|拍照|拍照
Insert YouTube video|插入 YouTube 影片|插入 YouTube 视频
YouTube URL|YouTube 網址|YouTube 网址
User settings|使用者設定|用户设置
Other products|其他產品|其他产品
Your account ToS: Paid services|你的帳戶適用的服務條款：付費服務|你的账号适用的服务条款：付费服务
Your account ToS: Free services|你的帳戶適用的服務條款：免費服務|你的账号适用的服务条款：免费服务
Your account ToS: Unpaid services|你的帳戶適用的服務條款：未付費服務|你的账号适用的服务条款：未付费服务
Your account ToS:|你的帳戶適用的服務條款：|你的账号适用的服务条款：
Paid services|付費服務|付费服务
Free services|免費服務|免费服务
Unpaid services|未付費服務|未付费服务
View AI Studio and Gemini status|查看 AI Studio 和 Gemini 的服務狀態|查看 AI Studio 和 Gemini 的服务状态
Billing Support|帳務支援|结算支持
Terms of service|服務條款|服务条款
Privacy policy|隱私權政策|隐私政策
Start a chat or vibe code an app|開始對話，或用自然語言開發應用程式|开始对话，或用自然语言开发应用
Vibe code an app|用自然語言開發應用程式|用自然语言开发应用
Start a chat with a model|與模型開始對話|与模型开始对话
Search the Gemini API documentation|搜尋 Gemini API 文件|搜索 Gemini API 文档
Create an API key|建立 API 金鑰|创建 API 密钥
View keyboard shortcuts|查看鍵盤快速鍵|查看键盘快捷键
Keyboard shortcuts|鍵盤快速鍵|键盘快捷键
Try in Playground|在模型試用區試用|在模型试验场试用
is now available|現已推出|现已推出
Next-generation image generation and precision editing with native alpha transparency, layer decomposition, object segmentation, and enhanced spatial control.|新一代圖片生成與精準編輯功能，原生支援 Alpha 透明度、圖層分解、物件分割，並強化空間控制。|新一代图片生成与精准编辑功能，原生支持 Alpha 透明度、图层分解、对象分割，并强化空间控制。
Real-time voice and video with lower latency, proactive video, and an expanded voice catalog.|即時語音與視訊的延遲更低，支援主動式視訊，並提供更多語音選擇。|实时语音与视频的延迟更低，支持主动式视频，并提供更多语音选择。
Real-time speech-to-speech translation for 70+ languages. Starts translating while the speaker is still talking, keeps the speaker's voice or uses a preset voice, and auto-detects the spoken language for two-way conversations.|支援 70 多種語言的即時語音互譯。說話時就能開始翻譯，可保留說話者的聲音或使用預設語音，並在雙向對話中自動偵測語言。|支持 70 多种语言的实时语音互译。说话时就能开始翻译，可保留说话者的声音或使用默认语音，并在双向对话中自动检测语言。
Collapse navigation menu|收合導覽選單|收起导航菜单
Expand navigation menu|展開導覽選單|展开导航菜单
Usage & Billing|用量與帳單|用量与账单
Rate Limit|速率限制|速率限制
Spend|支出|支出
Observe|監控|监控
Agents|代理|智能体
Logs|記錄|日志
Changelog|更新記錄|更新日志
Press space for more information.|按空白鍵查看更多資訊。|按空格键查看更多信息。
Enable Build notifications|啟用建構通知|启用构建通知
Disable Build notifications|停用建構通知|停用构建通知
Enable autocomplete suggestions while typing|輸入時啟用自動完成建議|输入时启用自动完成建议
Disable autocomplete suggestions|停用自動完成建議|停用自动完成建议
Submit: Ctrl + Enter Newline: Enter|送出：Ctrl + Enter　換行：Enter|送出：Ctrl + Enter　换行：Enter
Submit: Enter Newline: Shift + Enter|送出：Enter　換行：Shift + Enter|送出：Enter　换行：Shift + Enter
API quickstart|API 快速入門|API 快速入门
Docs|文件|文档
No prompts yet|目前沒有提示詞|目前没有提示词
2026 Passport|2026 年護照|2026 年护照
  `.trim().split('\n'));

  const dashboardDictionary = makeDictionary(`
No agents yet|目前沒有代理|目前没有智能体
See the quickstart guide to create your first agent with custom instructions, skills, and a sandboxed environment.|請參閱快速入門指南，使用自訂指令、技能和沙箱環境建立第一個代理。|请参阅快速入门指南，使用自定义指令、技能和沙箱环境创建第一个智能体。
View quickstart|查看快速入門|查看快速入门
Agent details|代理詳細資訊|智能体详细信息
Group by|分組依據|分组依据
Filter by|篩選依據|筛选依据
Key|金鑰|密钥
Billing Tier|計費級別|计费级别
Set up billing|設定計費|设置计费
Free tier|免費級別|免费级别
View spend|查看支出|查看支出
View usage|查看用量|查看用量
View logs|查看記錄|查看日志
Gemini API Billing|Gemini API 帳單|Gemini API 账单
Billing account|帳單帳戶|结算账号
ID:|ID：|ID：
Unknown Tier|未知級別|未知级别
Unable to fetch your tier. Try again later.|無法取得你的級別，請稍後再試。|无法取得你的级别，请稍后再试。
Imported in AI Studio|已匯入 AI Studio|已导入 AI Studio
Import projects|匯入專案|导入项目
To view other projects,|如要查看其他專案，請|如要查看其他项目，请
go to Cloud Console|前往 Cloud 控制台|前往 Cloud 控制台
Prepay billing is required for this account|此帳戶須採用預付制|此账号须采用预付制
Prepay is required for this billing account.|此帳單帳戶須採用預付制。|此结算账号须采用预付制。
Set up prepay|設定預付制|设置预付制
Billing Account Cost for Gemini API|帳單帳戶的 Gemini API 費用|结算账号的 Gemini API 费用
Costs take a few hours to show up, and might take longer than 24 hours.|費用需數小時才會顯示，有時可能超過 24 小時。|费用需数小时才会显示，有时可能超过 24 小时。
The graph shows Gemini API spend across both|圖表顯示你的帳單帳戶採用|图表显示你的结算账号采用
for your billing account.|的 Gemini API 支出。|的 Gemini API 支出。
prepay and postpay|預付制和後付制|预付制和后付制
Documentation for Gemini API billing|Gemini API 計費說明文件|Gemini API 计费说明文档
Free Trial|免費試用|免费试用
Import Cloud projects to use with the Gemini API|匯入 Cloud 專案以使用 Gemini API|导入 Cloud 项目以使用 Gemini API
Gemini API log settings|Gemini API 記錄設定|Gemini API 日志设置
Gemini API Logs|Gemini API 記錄|Gemini API 日志
Disabled|已停用|已停用
Dataset|資料集|数据集
Filter by dataset|依資料集篩選|依数据集筛选
All datasets|所有資料集|所有数据集
Set up billing to enable Gemini API logging|設定計費以啟用 Gemini API 記錄功能|设置计费以启用 Gemini API 日志功能
You can then view your Gemini API history and create datasets.|之後即可查看 Gemini API 歷程並建立資料集。|之后即可查看 Gemini API 历程并创建数据集。
You need an active billing account to enable logging.|必須有有效的帳單帳戶才能啟用記錄功能。|必须有有效的结算账号才能启用日志功能。
Documentation for Gemini API logs|Gemini API 記錄說明文件|Gemini API 日志说明文档
View and manage settings|查看及管理設定|查看及管理设置
Logs containing videos or PDFs are currently not supported.|目前不支援含影片或 PDF 的記錄。|目前不支持含视频或 PDF 的日志。
Storage is NOT enabled for either the GenerateContent or Interactions API.|GenerateContent 和 Interactions API 均未啟用儲存功能。|GenerateContent 和 Interactions API 均未启用储存功能。
Projects|專案|项目
Understanding projects|認識專案|认识项目
Create a new project|建立新專案|创建新项目
Search for a project|搜尋專案|搜索项目
Keys|金鑰|密钥
Monthly Spend|每月支出|每月支出
View API keys|查看 API 金鑰|查看 API 密钥
Copy project ID|複製專案 ID|复制项目 ID
Can't find your projects here?|在這裡找不到你的專案嗎？|在这里找不到你的项目吗？
Only imported projects appear here. If you don't see your projects, you can import projects from Google Cloud on this page.|這裡只會顯示已匯入的專案。如果找不到你的專案，可以在此頁面從 Google Cloud 匯入。|这里只会显示已导入的项目。如果找不到你的项目，可以在此页面从 Google Cloud 导入。
Gemini API Spend|Gemini API 支出|Gemini API 支出
There is no billing currently set up for this project|這個專案尚未設定計費|这个项目尚未设置计费
Documentation for Gemini API spend cap|Gemini API 支出上限說明文件|Gemini API 支出上限说明文档
Status|狀態|状态
Overview|總覽|概览
Audio|音訊|音频
Usage data may take up to 15 minutes to update. Usage information displayed is for the API and does not reflect AI Studio usage, which is offered free of charge (when no API key is selected). For latency/traffic data & method filtering please visit the|用量資料最多需要 15 分鐘才會更新。此處只顯示 API 用量，不含 AI Studio 用量（未選取 API 金鑰時可免費使用）。如要查看延遲和流量資料或依方法篩選，請前往|用量数据最多需要 15 分钟才会更新。此处仅显示 API 用量，不含 AI Studio 用量（未选择 API 密钥时可免费使用）。如需查看延迟和流量数据或按方法筛选，请前往
Gemini API Usage|Gemini API 用量|Gemini API 用量
Total input tokens|輸入權杖總數|输入令牌总数
Total output tokens|輸出權杖總數|输出令牌总数
Total requests|請求總數|请求总数
Usage is reflective of all request types to the Gemini API.|用量包含所有類型的 Gemini API 請求。|用量包含所有类型的 Gemini API 请求。
Total API Requests|API 請求總數|API 请求总数
Total API Errors|API 錯誤總數|API 错误总数
Switch to line chart|切換為折線圖|切换为折线图
Usage per model|各模型用量|各模型用量
Usage is reflective of GenerateContent, CreateInteraction, BidiGenerateContent, EmbedContent, and CreateDecision requests.|用量包含 GenerateContent、CreateInteraction、BidiGenerateContent、EmbedContent 和 CreateDecision 請求。|用量包含 GenerateContent、CreateInteraction、BidiGenerateContent、EmbedContent 和 CreateDecision 请求。
Input Tokens per model|各模型的輸入權杖數|各模型的输入令牌数
Switch to bar chart|切換為長條圖|切换为柱状图
Output Tokens per model|各模型的輸出權杖數|各模型的输出令牌数
Requests per model|各模型的請求數|各模型的请求数
Cloud Console|Cloud 控制台|Cloud 控制台
Change timezone|變更時區|变更时区
Toggle view all models|切換是否顯示所有模型|切换是否显示所有模型
Charts|圖表|图表
View in charts|在圖表中查看|在图表中查看
This chart is described by one or more grids. A grid row represents a time series. A grid column corresponds to a timestamp. By default, charts hide most columns. To display the hidden columns next to the activated column, use the Read previous item (up arrow) key until you access the column header, and then use the Activate button (enter) key.|此圖表以一或多個表格呈現。每列代表時間序列，每欄對應一個時間戳記。預設會隱藏大部分欄位。按向上鍵讀取上一項，移至欄標題後按 Enter，即可顯示相鄰的隱藏欄位。|此图表以一个或多个表格呈现。每行代表时间序列，每列对应一个时间戳。默认隐藏大部分列。按向上键读取上一项，移至列标题后按 Enter 即可显示相邻的隐藏列。
Unpinning the X axis cursor allows the cursor to follow the mouse while hovering over the chart. The X axis cursor will always be pinned while using keyboard navigation to indicate that the values reflected in the tooltip or the legend are associated with the position of the X axis cursor.|取消固定 X 軸游標後，游標會隨滑鼠在圖表上移動。使用鍵盤導覽時，X 軸游標會保持固定，指出工具提示或圖例數值所對應的位置。|取消固定 X 轴光标后，光标会随鼠标在图表上移动。使用键盘导航时，X 轴光标会保持固定，指出工具提示或图例数值所对应的位置。
Navigate this grid using arrow keys. Page Up and Page Down moves focus up and down by 10 rows. Home and End moves focus to the first and last cell in the current row. Ctrl+Home and Ctrl+End moves focus to the first and last cell of the grid.|使用方向鍵瀏覽表格。按 Page Up 或 Page Down 上下移動 10 列。按 Home 或 End 移至目前列的第一格或最後一格。按 Ctrl+Home 或 Ctrl+End 移至表格的第一格或最後一格。|使用方向键浏览表格。按 Page Up 或 Page Down 上下移动 10 行。按 Home 或 End 移至目前行的第一格或最后一格。按 Ctrl+Home 或 Ctrl+End 移至表格的第一格或最后一格。
If subsequent columns are omitted, activating a column header will reveal all subsequent columns up to the next revealed column.|若後方有隱藏欄位，啟用欄標題即可展開至下一個可見欄位。|若后方有隐藏列，激活列标题即可展开至下一个可见列。
If subsequent rows are omitted, activating a row header will reveal all subsequent rows up to the next revealed row.|若下方有隱藏列，啟用列標題即可展開至下一個可見列。|若下方有隐藏行，激活行标题即可展开至下一个可见行。
Activating a grid cell will open the tooltip at this data point.|啟用儲存格即可開啟該資料點的工具提示。|启用单元格即可开启该数据点的工具提示。
Hide threshold line|隱藏門檻線|隐藏门槛线
Show threshold line|顯示門檻線|显示门槛线
Default|預設|默认
Bar Requests|請求數長條圖|请求数柱状图
Line Success Rate|成功率折線圖|成功率折线图
Bar Total API Errors|API 錯誤總數長條圖|API 错误总数柱状图
Line Input Tokens per model|各模型輸入權杖數折線圖|各模型输入令牌数折线图
Line Output Tokens per model|各模型輸出權杖數折線圖|各模型输出令牌数折线图
Line Requests per model|各模型請求數折線圖|各模型请求数折线图
  `.trim().split('\n'));

  const docsDictionary = makeDictionary(`
Documentation sections|文件章節|文档章节
API reference|API 參考資料|API 参考数据
Documentation filter|文件篩選器|文档筛选器
Filter documentation|篩選文件|筛选文档
Filter|篩選|筛选
Overview|總覽|总览
Coding agent setup|程式設計代理設定|编程智能体设置
API CLI|API 命令列介面|API 命令列界面
All models|所有模型|所有模型
Choosing a model|選擇模型|选择模型
Decisions|決策|决策
Live translate|即時翻譯|实时翻译
Text-to-speech|文字轉語音|文字转语音
Transcribe|轉錄|转录
Embeddings|嵌入向量|嵌入向量
Robotics|機器人技術|机器人技术
Core capabilities|核心功能|核心功能
Text|文字|文字
Image|圖片|图片
Video|影片|视频
Documents|文件|文档
Speech and audio|語音與音訊|语音与音频
Long context|長上下文|长上下文
Long decode|長篇解碼|长篇解码
Antigravity agent|Antigravity 代理|Antigravity 智能体
Building managed agents|建構代管代理|构建托管智能体
Environments|環境|环境
Credentials|憑證|凭据
Hooks|掛鉤|挂钩
Deep Research agent|深度研究代理|深度研究智能体
Google Maps|Google 地圖|Google 地图
Computer use|操作電腦|操作电脑
File search|檔案搜尋|文档搜索
Tool retrieval|工具檢索|工具检索
Combine tools and function calling|結合工具與函式呼叫|结合工具与函数调用
Capabilities|功能|功能
Live transcription|即時轉錄|实时转录
Live translation|即時翻譯|实时翻译
Tool use|使用工具|使用工具
Session management|工作階段管理|工作阶段管理
Ephemeral tokens|短效權杖|短效令牌
Best practices|最佳做法|最佳做法
Optimization|最佳化|最佳化
Batch API|批次 API|批次 API
Webhooks|Webhook|Webhook
Flex inference|彈性推論|弹性推论
Priority inference|優先推論|优先推论
Context caching|上下文快取|上下文快取
Guides|指南|指南
Streaming|串流|串流
Background execution|背景執行|背景运行
Mid-conversation system instructions|對話中的系統指令|对话中的系统指令
File input|檔案輸入|文档输入
OpenAI compatibility|OpenAI 相容性|OpenAI 相容性
Token counting|權杖計數|令牌计数
Prompt engineering|提示詞工程|提示词工程
Safety|安全性|安全性
Frameworks|框架|框架
Playground quickstart|模型試用區快速入門|模型试验场快速入门
Agents in AI Studio|AI Studio 中的代理|AI Studio 中的智能体
Build apps|建構應用程式|构建应用
Plans and access|方案與存取權|方案与存取权
Troubleshoot AI Studio|排解 AI Studio 問題|排解 AI Studio 问题
Resources|資源|资源
Release notes|版本資訊|版本信息
Deprecations|淘汰項目|淘汰项目
Libraries|程式庫|程序库
Migration|遷移|迁移
Billing info|計費資訊|计费信息
Project and account verification|專案與帳戶驗證|项目与账号验证
API troubleshooting|API 疑難排解|API 疑难排解
API errors|API 錯誤|API 错误
Status|狀態|状态
(opens in a new tab)|（在新分頁開啟）|（在新分页开启）
Cookbook|範例集|范例集
Partner and library integrations|合作夥伴與程式庫整合|合作伙伴与程序库整合
Policies|政策|政策
Available regions|適用地區|适用地区
Abuse monitoring|濫用行為監控|滥用行为监控
Feedback information|意見回饋資訊|意见反馈信息
Breadcrumb|導覽路徑|导航路径
Welcome to Gemini API|歡迎使用 Gemini API|欢迎使用 Gemini API
Dropdown to allow users to switch between different interactions and generateContent API documentation|切換 Interactions 和 generateContent API 文件的下拉式選單|切换 Interactions 和 generateContent API 文档的下拉式菜单
Copy code to clipboard|將程式碼複製到剪貼簿|将代码复制到剪贴板
Meet the models|認識模型|认识模型
Model code|模型代碼|模型代码
Context|上下文|上下文
Max output|輸出上限|输出上限
Modalities|模態|模态
Text, Image, Audio, Video, Documents (PDF, Office, OpenDocument)|文字、圖片、音訊、影片、文件（PDF、Office、OpenDocument）|文字、图片、音频、视频、文档（PDF、Office、OpenDocument）
Try in AI Studio|在 AI Studio 試用|在 AI Studio 试用
Text, Image, Audio, Video, PDF|文字、圖片、音訊、影片、PDF|文字、图片、音频、视频、PDF
Text, Image, Video → Image, Text|文字、圖片、影片 → 圖片、文字|文字、图片、视频 → 图片、文字
View all models|查看所有模型|查看所有模型
Explore Capabilities|探索功能|探索功能
Voice|語音|语音
Interactive worlds|互動世界|互动世界
More|更多|更多
Read docs|閱讀文件|阅读文档
Create agents|建立代理|创建智能体
Agents quickstart|代理快速入門|智能体快速入门
Interactions Overview|Interactions API 總覽|Interactions API 总览
Migration Guide|遷移指南|迁移指南
Build in Google AI Studio|在 Google AI Studio 中建構|在 Google AI Studio 中构建
AI Studio overview|AI Studio 總覽|AI Studio 总览
View page in|檢視頁面格式：|检视页面格式：
Was this helpful?|這篇文件有幫助嗎？|这篇文档有帮助吗？
Useful documentation|文件有幫助|文档有帮助
Not useful documentation|文件沒有幫助|文档没有帮助
Documentation policy|文件政策|文档政策
Press / to filter|按 / 篩選|按 / 筛选
Copy to clipboard|複製到剪貼簿|复制到剪贴板
Read Image generation docs|閱讀圖片生成文件|阅读图片生成文档
Try Managed Agents in AI Studio|在 AI Studio 試用代管代理|在 AI Studio 试用托管智能体
  `.trim().split('\n'));

  const storageKey = 'interfaceLocale';
  let locale = GM_getValue(storageKey, 'zh-TW');
  if (!Object.hasOwn(dictionaries, locale) && locale !== 'original') {
    locale = 'zh-TW';
  }

  // 僅翻譯介面標籤。排除編輯器、對話回合、程式碼與使用者命名的項目。
  const excluded = [
    'script', 'style', 'template', 'iframe', 'svg', 'pre', 'code', 'kbd',
    'ms-icon', 'mat-icon', '.google-symbols', '.material-icons', '[class*="material-symbols"]',
    '[hidden]', '[translate="no"]',
    'ms-chat-turn', 'ms-prompt-turn', 'ms-model-response', 'ms-text-chunk',
    'ms-chat-turn-content', 'ms-prompt-title', 'ms-prompt-history-list', 'ms-prompt-list-item',
    '.project-name', '.key-name', 'ms-project-selector mat-select-trigger',
    'td .project .project-table-link', 'td .project .key-table-link', 'ms-api-key-table .mat-column-Key .sub-text',
    'ms-markdown', '.markdown', '.monaco-editor', '.cm-editor',
    '.markdown-body', '.chat-message', '.model-response', '.user-message',
    '[data-message-role]', '[data-turn-role]', '[data-author-role]', '[role="log"]',
    '[data-user-content]', 'ms-app-preview', 'ms-app-code-editor',
  ].join(', ');
  const editor = '[contenteditable]:not([contenteditable="false"]), textarea, input, [role="textbox"]';
  const label = [
    'button', 'summary', 'label', 'legend', 'option', 'th', 'h1', 'h2', 'h3', 'h4',
    'h5', 'h6', '[role="heading"]', '[role="button"]', '[role="switch"]', '[role="combobox"]',
    '[role="checkbox"]', '[role="tab"]', '[role="menuitem"]', '[role="menuitemradio"]',
    '[role="menuitemcheckbox"]', '[role="option"]', '[role="tooltip"]',
    'mat-slide-toggle', 'mat-checkbox', 'mat-label', 'mat-option', 'mat-select',
    '.mat-mdc-tooltip', 'a[href]',
  ].join(', ');
  const dynamicLink = [
    'a[href*="/prompts/"]:not([href*="/prompts/new_"]):not([href$="/prompts/history"])',
    'a[href*="/apps/"]:not([href*="/apps/bundled/"]):not([href$="/apps/gallery"])',
    'a[href*="drive.google.com"]:not(.header-actions a)',
  ].join(', ');
  const workspaceChrome = [
    'nav', 'aside', '[role="navigation"]', '[role="complementary"]',
    'ms-sidebar', 'ms-nav', 'ms-run-settings', 'ms-prompt-run-settings',
    'ms-model-selector', 'ms-tools-settings', '[role="listbox"]', '[role="dialog"]',
    'dialog', '.cdk-overlay-pane',
  ].join(', ');
  const attributes = ['aria-label', 'title', 'placeholder', 'aria-placeholder', 'data-placeholder'];
  const placeholderAttributes = new Set(['placeholder', 'aria-placeholder', 'data-placeholder']);
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const appHeadingParts = makeDictionary([
    // 實際的 hero-word 標題以五個獨立 span 呈現。
    'Build|實現|实现',
    'your|你的|你的',
    'ideas|構想|创意',
    'with|（使用 |（使用 ',
    'Gemini|Gemini）|Gemini）',
    'your ideas|你的構想|你的创意',
    'with Gemini|（使用 Gemini）|（使用 Gemini）',
    'your ideas with Gemini|你的構想（使用 Gemini）|你的创意（使用 Gemini）',
    'Build your ideas|實現你的構想|实现你的创意',
  ]);
  const appHeading = 'build your ideas with gemini';
  const appHeadingSelector = 'h1, h2, [role="heading"]';
  const appsPath = /^\/apps(?:\/|$)/;

  function sourceText(node) {
    const saved = originalText.get(node);
    return saved?.applied === node.data ? saved.original : node.data;
  }

  function splitAppHeading(element, key, page) {
    if (!page.apps || !appHeadingParts[locale]?.has(key)) return;
    const heading = element.closest(appHeadingSelector);
    if (!heading) return;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const parts = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.parentElement.closest(excluded)) parts.push(sourceText(node));
    }
    if (normalize(parts.join(' ')) === appHeading) return appHeadingParts[locale].get(key);
  }

  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

  function modelMetadata(value) {
    const input = locale === 'zh-TW' ? '輸入' : '输入';
    const output = locale === 'zh-TW' ? '輸出' : '输出';
    if (/^(?:\/\s*)?(?:input|output):\s*\$[0-9.,]+(?:\s*\/\s*(?:output:\s*\$[0-9.,]+)?)?$/i.test(value)) {
      return value.replace(/input:\s*/gi, input + '：').replace(/output:\s*/gi, output + '：');
    }

    const date = value.match(/^release date:\s*([a-z]{3}) (\d{1,2}), (\d{4})$/i);
    if (date) {
      const month = months.indexOf(date[1].toLowerCase()) + 1;
      if (month) {
        const label = locale === 'zh-TW' ? '發布日期' : '发布日期';
        return label + '：' + date[3] + ' 年 ' + month + ' 月 ' + date[2] + ' 日';
      }
    }

    const limits = value.match(/^up to ([\d,]+)\. responses beyond ([\d,]+) tokens continue automatically in multiple parts, so they take longer\.$/i);
    if (limits) {
      const [, maximum, threshold] = limits;
      return locale === 'zh-TW'
        ? '上限為 ' + maximum + '。超過 ' + threshold + ' 個權杖的回覆會自動分段繼續生成，因此需要較長時間。'
        : '上限为 ' + maximum + '。超过 ' + threshold + ' 个令牌的回复会自动分段继续生成，因此需要更长时间。';
    }
  }

  function rateMetadata(original, dictionary) {
    const value = original.trim().replace(/\s+/g, ' ');
    const simplified = locale === 'zh-CN';

    const range = value.match(/^peak usage per model compared to its limit over (?:the )?last (hour|(?:\d+ )?(?:hours?|days?))$/i);
    if (range) {
      const amount = range[1].match(/\d+/)?.[0] ?? '1';
      const unit = range[1].toLowerCase().includes('hour') ? (simplified ? '小时' : '小時') : '天';
      return simplified
        ? '比较最近 ' + amount + ' ' + unit + '内各模型的峰值用量与其上限'
        : '比較最近 ' + amount + ' ' + unit + '內各模型的尖峰用量與各自的上限';
    }

    const unlimited = value.match(/^(\d[\d,.]*[kmb]?)\s*\/\s*unlimited$/i);
    if (unlimited) return unlimited[1] + ' / ' + dictionary.get('unlimited');

    const chart = value.match(/^(populate data for|no data available for) table,\s*"?([^",]+)"?,\s*on chart,\s*"?([^"]+)"?$/i);
    if (chart) {
      const title = dictionary.get(normalize(chart[3]));
      const series = dictionary.get(normalize(chart[2]));
      if (title && series) {
        const action = chart[1].toLowerCase().startsWith('populate')
          ? (simplified ? '加载数据表' : '載入資料表')
          : (simplified ? '数据表暂无数据' : '資料表目前沒有資料');
        return title + '，' + series + '，' + action;
      }
    }

    const bounds = value.match(/^Data values on this chart range from a minimum of ([\d.,]+[kmb]?) to a maximum of ([\d.,]+[kmb]?)\.$/i);
    if (bounds) {
      return simplified
        ? '此图表的数据最小值为 ' + bounds[1] + '，最大值为 ' + bounds[2] + '。'
        : '此圖表的資料最小值為 ' + bounds[1] + '，最大值為 ' + bounds[2] + '。';
    }
  }

  // 只翻譯完整的價格提示，保留網站提供的金額、解析度及權杖數。
  function pricingHint(value) {
    const cn = locale === 'zh-CN';
    const images = value.match(/^Image output is priced at (\$[\d.]+) per 1,000,000 tokens\. (.+)$/);
    if (images) {
      const rows = images[2].split(/ (?=Output images )/).map(row =>
        row.match(/^Output images (?:at |up to )(.+) consume ([\d,]+) tokens and are equivalent to (\$[\d.]+) per image\.$/));
      if (rows.some(row => !row)) return;
      return (cn ? '图片输出每百万令牌 ' : '圖片輸出每百萬權杖 ') + images[1] + '。' +
        rows.map(([line, size, tokens, cost]) => (line.startsWith('Output images up to') ? (cn ? '不超过 ' : '不超過 ') : '') +
          size + (cn ? ' 每张消耗 ' : ' 每張消耗 ') + tokens + (cn ? ' 个令牌，约 ' : ' 個權杖，約 ') + cost + '。').join('');
    }
    const audio = value.match(/^API pricing per 1M tokens\. Audio tokens correspond to 25 tokens per second of audio\. (?:Estimated blended rate is ~|Equivalent to )(\$[\d.]+) per minute(?: \(assuming ~(\d+) output text tokens per minute\))?\. Usage in AI Studio UI is free of charge when no API key is selected$/);
    if (audio) {
      const estimate = audio[2] ? (cn ? '按每分钟输出约 ' + audio[2] + ' 个文本令牌估算，' : '以每分鐘輸出約 ' + audio[2] + ' 個文字權杖估算，') : '';
      return cn ? '每百万令牌的 API 价格。音频每秒 25 个令牌。' + estimate + '每分钟约 ' + audio[1] + '。未选择 API 密钥时，使用 AI Studio 界面免费。'
        : '每百萬權杖的 API 價格。音訊每秒 25 個權杖。' + estimate + '每分鐘約 ' + audio[1] + '。未選取 API 金鑰時，使用 AI Studio 介面不收費。';
    }
    const clip = value.match(/^About (\$[\d.]+) per second of (\d+p) video \(about (\$[\d.]+) for a (\d+)s clip, (\$[\d.]+) for a (\d+)s clip\)$/);
    if (clip) return clip[2] + (cn ? ' 视频每秒约 ' : ' 影片每秒約 ') + clip[1] + '（' +
      clip[4] + (cn ? ' 秒约 ' : ' 秒約 ') + clip[3] + '，' + clip[6] + (cn ? ' 秒约 ' : ' 秒約 ') + clip[5] + '）';
    const video = value.match(/^Video and native audio output streams at (\d+p) and (\d+ fps) \(([\d,]+) tokens per frame, ([\d,]+) tokens per second\), equivalent to approximately (\$[\d.]+) per second \((\$[\d.]+) per 60-second minute, or up to ~(\$[\d.]+) per 2-minute session\)\. Intermediate Gemini-in-the-loop \(GITL\) orchestration tokens are absorbed and not billed\.$/);
    if (video) {
      const [, size, fps, frame, second, cost, minute, session] = video;
      const detail = size + '、' + fps + (cn ? '（每帧 ' : '（每影格 ') + frame + '，每秒 ' + second;
      return cn ? '视频和原生音频以 ' + detail + ' 个令牌）输出，每秒约 ' + cost + '，每分钟 ' + minute + '，每次 2 分钟的会话最高约 ' + session + '。中间的 GITL 编排令牌不计费。'
        : '影片和原生音訊以 ' + detail + ' 個權杖）輸出，每秒約 ' + cost + '，每分鐘 ' + minute + '，每次 2 分鐘的工作階段最高約 ' + session + '。中間的 GITL 協調權杖不計費。';
    }
  }

  function dashboardMetadata(value, dictionary) {
    const cn = locale === 'zh-CN';
    const date = value.match(/^([a-z]+) (\d{1,2})(?: - (\d{1,2}))?, (\d{4})$/i);
    if (date) {
      const month = months.indexOf(date[1].slice(0, 3).toLowerCase()) + 1;
      if (month) return date[4] + ' 年 ' + month + ' 月 ' + date[2] + (date[3] ? ' 至 ' + date[3] : '') + ' 日';
    }
    const count = value.match(/^(·\s*)?([\d,]+) (projects?|keys?)$/i);
    if (count) {
      const unit = count[3].toLowerCase().startsWith('key')
        ? (cn ? ' 个密钥' : ' 把金鑰') : (cn ? ' 个项目' : ' 個專案');
      return (count[1] ?? '') + count[2] + unit;
    }
    const credits = value.match(/^([a-z]{0,3}[$€¥£]?[\d,.]+) eligible GCP credits$/i);
    if (credits) return credits[1] + (cn ? ' 可用的 GCP 赠金' : ' 可用的 GCP 抵免額');
    const grid = value.match(/^Grid for data, "([^"]+)", on chart, "([^"]+)"\. (.+)$/i);
    if (grid) {
      const series = dictionary.get(normalize(grid[1]));
      const title = dictionary.get(normalize(grid[2]));
      const help = dictionary.get(normalize(grid[3]));
      if (series && title && help) return title + '，' + series + '。' + help;
    }
    const inactive = value.match(/^To save memory, this table is inactive by default\. To populate this table, click the "(Populate data for table, .+)" button just prior to this table\.$/i);
    if (inactive) {
      const action = rateMetadata(inactive[1], dictionary);
      if (action) return cn
        ? '为节省内存，此表默认停用。点击表格前的“' + action + '”按钮即可加载。'
        : '為節省記憶體，此表預設停用。點選表格前的「' + action + '」按鈕即可載入。';
    }
    return rateMetadata(value, dictionary);
  }

  function surfaceTranslation(key, page, original) {
    if (!page.dictionary || !key) return;
    const value = original.trim().replace(/\s+/g, ' ').replaceAll('’', "'");
    const common = chromeDictionary[locale].get(key.replaceAll('’', "'"));
    if (common) return common;
    const announcement = value.match(/^((?:Gemini|Nano Banana|Genie|Lyria|Veo|Imagen)[\w .+-]*) is now available[.!]?$/i);
    if (announcement) return announcement[1] + ' ' + chromeDictionary[locale].get('is now available');
    if (page.prompt || page.apps) {
      const number = key.match(/^page (\d+)$/);
      if (number) return '第 ' + number[1] + (locale === 'zh-CN' ? ' 页' : ' 頁');
    }
    if (page.prompt && /^(Image output|API pricing|Video and native|About \$)/i.test(value)) {
      return page.surface?.get(key) ?? pricingHint(value);
    }
    if (page.docs) {
      const model = value.match(/^(Try|View) ((?:Gemini|Nano Banana)[\w .+-]+) (in AI Studio|model details)$/i);
      if (model) return model[1].toLowerCase() === 'try' ? (locale === 'zh-CN' ? '在 AI Studio 试用 ' : '在 AI Studio 試用 ') + model[2]
        : '查看 ' + model[2] + (locale === 'zh-CN' ? ' 模型详情' : ' 模型詳細資訊');
      const section = value.match(/^Copy link to (.+) section$/i);
      if (section) {
        const title = page.surface.get(normalize(section[1])) ?? section[1];
        return locale === 'zh-CN' ? '复制“' + title + '”章节链接' : '複製「' + title + '」章節連結';
      }
    }
    const translation = page.surface?.get(key) ?? page.billing?.get(key) ?? page.appEmpty?.get(key);
    if (translation || !page.dashboard) return translation;
    return page.dashboard.get(key) ?? dashboardMetadata(value, page.dashboard);
  }

  function translated(value, translation) {
    if (!translation) return value;
    const start = value.match(/^\s*/)[0];
    const end = value.match(/\s*$/)[0];
    return start + translation + end;
  }

  function eligibleWorkspace(element, page) {
    return page.workspace && (page.newChat || element.closest(workspaceChrome));
  }

  // 卡片內只處理操作與分類，保留作者撰寫的名稱和描述。
  function protectedContent(element, key) {
    if (element.closest('ms-app-card')) return !element.closest('ms-app-card button, ms-app-card .applet-tag');
    if (element.matches('nav .nav-item-main-text') && element.closest('ms-nav-items-build-v2') &&
        /^\d{4} Passport$/i.test(key)) return false;
    if (key === 'drive' && element.closest('[role="menu"], [role="menuitem"], .cdk-overlay-pane')) return false;
    return element.closest(dynamicLink);
  }

  function translateText(node, page) {
    const current = node.data;
    const original = sourceText(node);
    const key = normalize(original);
    const primary = page.dictionary?.get(key);
    const secondary = page.workspaceDictionary?.get(key);
    const surface = surfaceTranslation(key, page, original);
    const metadata = page.prompt && page.dictionary ? modelMetadata(key) : undefined;
    let translation;
    let headingPart;
    if (primary || secondary || surface || metadata || (page.apps && appHeadingParts[locale]?.has(key))) {
      const element = node.parentElement;
      if (element && !element.closest(editor) && !protectedContent(element, key)) {
        headingPart = splitAppHeading(element, key, page);
        translation = surface ?? metadata;
        if (!translation && primary && (element.closest(label) || element.closest('nav, .section-header, .applet-tag, ms-library-search-bar') || (page.welcome && element.closest('p')))) {
          translation = primary;
        }
        if (!translation && secondary && eligibleWorkspace(element, page)) {
          translation = secondary;
        }
      }
    }
    const next = headingPart ?? translated(original, translation);
    if (next !== current) node.data = next;
    if (next === original) originalText.delete(node);
    else originalText.set(node, { original, applied: next });
  }

  function translateAttributes(element, page) {
    let saved = originalAttributes.get(element);
    for (const attribute of attributes) {
      const current = element.getAttribute(attribute);
      if (current === null) {
        saved?.delete(attribute);
        continue;
      }
      const previous = saved?.get(attribute);
      const original = previous?.applied === current ? previous.original : current;
      const key = normalize(original);
      const primary = page.dictionary?.get(key);
      const secondary = page.workspaceDictionary?.get(key);
      const surface = surfaceTranslation(key, page, original);
      let translation;
      if ((primary || secondary || surface) && !protectedContent(element, key)) {
        const editable = element.closest(editor);
        const workspace = eligibleWorkspace(element, page);
        // Angular 也會把提示字串放在編輯器的內層元素或外層容器。
        const eligible = placeholderAttributes.has(attribute)
          ? editable || workspace || surface || element.matches("ms-input-field")
          : !editable || editable === element;
        if (eligible) translation = surface ?? primary ?? (workspace ? secondary : undefined);
      }
      const next = translated(original, translation);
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

  function scan(root, page) {
    if (!root.isConnected) return;
    const element = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (!element || element.closest(excluded)) return;

    if (root.nodeType === Node.TEXT_NODE) {
      translateText(root, page);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;

    translateAttributes(root, page);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.nodeType === Node.ELEMENT_NODE && node.matches(excluded)
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) translateText(node, page);
      else translateAttributes(node, page);
    }
  }

  // 案例與行銷內頁有自己的內容與語系。
  function supportedPage(path) {
    return !/^\/(?:case-studies|models|live-api|managed-agents|vibe-code)(?:\/|$)/.test(path);
  }

  const dashboardDictionaries = {};
  for (const language of Object.keys(dictionaries)) {
    dashboardDictionaries[language] = new Map([...rateDictionary[language], ...dashboardDictionary[language]]);
  }

  const pending = new Set();
  let frame = null;
  let lastPath;

  function enqueue(node) {
    pending.add(node);
    if (frame === null) frame = requestAnimationFrame(flush);
  }

  function collect(records) {
    const onAppsPage = appsPath.test(location.pathname);
    for (const record of records) {
      // 建構頁的標題有時分段出現。新增或改寫一段時，重新檢查整個標題。
      if (onAppsPage && record.type !== 'attributes') {
        const element = record.target.nodeType === Node.ELEMENT_NODE
          ? record.target : record.target.parentElement;
        const heading = element?.closest(appHeadingSelector);
        if (heading) enqueue(heading);
      }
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
      const apps = appsPath.test(path);
      const history = /^\/(?:prompts\/?$|prompts\/history(?:\/|$)|history(?:\/|$)|library(?:\/|$))/.test(path);
      const prompt = /^\/prompts\//.test(path) && !history;
      const api = /^\/(?:api-keys|apikey|projects)(?:\/|$)/.test(path);
      const rate = /^\/(?:rate-limit|rate-limits)(?:\/|$)/.test(path);
      const docs = /^\/docs(?:\/|$)/.test(path);
      const dashboard = api || rate || /^\/(?:usage|billing|spend|logs|agent-dashboard|agents)(?:\/|$)/.test(path);
      const workspace = apps || history || prompt || dashboard;
      let scope;
      if (apps) scope = appsDictionary;
      else if (history) scope = historyDictionary;
      else if (prompt) scope = promptDictionary;
      else if (api) scope = apiDictionary;
      else if (docs) scope = docsDictionary;
      const page = {
        apps,
        prompt,
        docs,
        dashboard: dashboard ? dashboardDictionaries[locale] : undefined,
        surface: scope?.[locale],
        billing: workspace ? billingDictionary[locale] : undefined,
        appEmpty: workspace ? appEmptyDictionary[locale] : undefined,
        dictionary: supported ? dictionaries[locale] : undefined,
        workspaceDictionary: workspace ? workspaceDictionaries[locale] : undefined,
        welcome: path === '/' || path === '/welcome',
        workspace,
        newChat: /^\/prompts\/new_chat\/?$/.test(path),
      };
      for (const node of pending) {
        // 若父節點已排定掃描，便不需再掃描同一個子樹。
        let ancestor = node.parentNode;
        while (ancestor && !pending.has(ancestor)) ancestor = ancestor.parentNode;
        if (!ancestor) scan(node, page);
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
