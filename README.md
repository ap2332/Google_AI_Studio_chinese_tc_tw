# Google AI Studio Chinese Interface

[繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

A userscript for Google AI Studio on the web that supports Traditional Chinese (Taiwan) and Simplified Chinese (China). It works with [Tampermonkey](https://www.tampermonkey.net/) and [Violentmonkey](https://violentmonkey.github.io/).

## Installing and switching languages

1. Install either userscript manager, open [Install the script](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js), and confirm installation.
2. Open [Google AI Studio](https://aistudio.google.com/). Refresh any already-open tabs after the first installation.
3. In the userscript manager’s extension menu, choose **繁體中文（台灣）** (Traditional Chinese), **简体中文（中国）** (Simplified Chinese), or **原始介面 / 原始界面** (Original interface). Traditional Chinese (Taiwan) is the initial default. Changes take effect immediately and are saved for next time.

## Translation scope

The script covers common labels on the home page, navigation, model playground and picker, run settings, upgrade dialog, history, build page, apps, API keys, and rate limits. A local dictionary translates the interface; prompts, model responses, editor contents, and code stay untouched. It also covers announcements, account and attachment menus, quick commands, dashboards, and documentation navigation. Google documentation articles and strings not in the dictionary remain in the original language. The script itself makes no network requests.

For missing or awkward translations, report the page path and original interface text in Issues.

## Authors and license

Made by ap2332 with Codex. This project contains AI-generated code and translations. The original project material is licensed under your choice of [MIT-0](LICENSE-mit-0.md) OR [0BSD](LICENSE-0bsd.md).

This dual license applies only to original material that https://github.com/ap2332 has the right to license. Third-party code, data, assets, and notices retain their existing terms.
