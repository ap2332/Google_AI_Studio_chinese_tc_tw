// ==UserScript==
// @name         Google AI Studio 中文介面
// @name:zh-CN   Google AI Studio 中文界面
// @namespace    https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw
// @version      1.0.2
// @description  將 Google AI Studio 常用介面翻譯成繁體中文（台灣）或簡體中文（中國）。
// @description:zh-CN 将 Google AI Studio 常用界面翻译成繁体中文（台湾）或简体中文（中国）。
// @author       ap2332 & Codex
// @license      Apache-2.0 with No Attribution additional permission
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

// Licensed under Apache 2.0 with the No Attribution additional permission.
// https://github.com/ap2332/Google_AI_Studio_chinese_tc_tw/blob/main/LICENSE.md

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
Model selection|選擇模型|选择模型
Search for a model or agent|搜尋模型或代理|搜索模型或智能体
Search for a model or agent...|搜尋模型或代理…|搜索模型或智能体…
All|全部|全部
Images|圖片|图像
Video|影片|视频
Audio|音訊|音频
Music|音樂|音乐
Agents|代理|智能体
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
Apps|應用程式|应用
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

  const apiDictionary = makeDictionary(`
Can't find your API keys here?|找不到你的 API 金鑰嗎？|找不到你的 API 密钥？
Can’t find your API keys here?|找不到你的 API 金鑰嗎？|找不到你的 API 密钥？
This list only shows API keys for projects imported into Google AI Studio. Import other projects to manage their associated API Keys. You can also create a new API Key above.|此清單只顯示已匯入 Google AI Studio 的專案所使用的 API 金鑰。若要管理其他專案的金鑰，請先匯入該專案。你也可以在上方建立新的 API 金鑰。|此列表仅显示已导入 Google AI Studio 的项目所使用的 API 密钥。如需管理其他项目的密钥，请先导入该项目。你也可以在上方创建新的 API 密钥。
This list only shows API keys for projects imported into Google AI Studio.|此清單只顯示已匯入 Google AI Studio 的專案所使用的 API 金鑰。|此列表仅显示已导入 Google AI Studio 的项目所使用的 API 密钥。
Import other projects to manage their associated API Keys.|若要管理其他專案的金鑰，請先匯入該專案。|如需管理其他项目的密钥，请先导入该项目。
You can also create a new API Key above.|你也可以在上方建立新的 API 金鑰。|你也可以在上方创建新的 API 密钥。
Import projects|匯入專案|导入项目
  `.trim().split('\n'));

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
    'a[href*="drive.google.com"]',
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
    'Build|實現|实现',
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

  function surfaceTranslation(key, page) {
    return page.surface?.get(key) ?? page.billing?.get(key);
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

  function translateText(node, page) {
    const current = node.data;
    const original = sourceText(node);
    const key = normalize(original);
    const primary = page.dictionary?.get(key);
    const secondary = page.workspaceDictionary?.get(key);
    const surface = surfaceTranslation(key, page);
    const metadata = page.prompt && page.dictionary ? modelMetadata(key) : undefined;
    let translation;
    let headingPart;
    if (primary || secondary || surface || metadata || (page.apps && appHeadingParts[locale]?.has(key))) {
      const element = node.parentElement;
      if (element && !element.closest(editor) && !element.closest(dynamicLink)) {
        headingPart = splitAppHeading(element, key, page);
        translation = surface ?? metadata;
        if (!translation && primary && (element.closest(label) || (page.welcome && element.closest('p')))) {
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
      const surface = surfaceTranslation(key, page);
      let translation;
      if ((primary || secondary || surface) && !element.closest(dynamicLink)) {
        const editable = element.closest(editor);
        const workspace = eligibleWorkspace(element, page);
        // Angular 也會把提示字串放在編輯器的內層元素或外層容器。
        const eligible = placeholderAttributes.has(attribute)
          ? editable || workspace || surface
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
      const workspace = apps || history || prompt || api || /^\/usage(?:\/|$)/.test(path);
      const scope = apps ? appsDictionary : history ? historyDictionary : prompt ? promptDictionary : api ? apiDictionary : undefined;
      const page = {
        apps,
        prompt,
        surface: scope?.[locale],
        billing: workspace ? billingDictionary[locale] : undefined,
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
