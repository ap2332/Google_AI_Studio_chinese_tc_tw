# Google AI Studio 中国語インターフェース

[English / All languages](README.md)

Google AI Studio のウェブ版を繁体字中国語（台湾）と簡体字中国語（中国）に対応させるユーザースクリプトです。[Tampermonkey](https://www.tampermonkey.net/) と [Violentmonkey](https://violentmonkey.github.io/) で動作します。

## インストールと言語の切り替え

1. いずれかのスクリプトマネージャーをインストールし、[スクリプトのインストール](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js)を開いてインストールを確定します。
2. [Google AI Studio](https://aistudio.google.com/) を開きます。初回インストール時に開いていたタブは再読み込みしてください。
3. マネージャーの拡張機能メニューで **繁體中文（台灣）**、**简体中文（中国）**、**原始介面 / 原始界面**（元の表示）から選びます。初期設定は繁体字中国語（台湾）です。切り替えは即座に反映され、次回のために保存されます。

## 翻訳の範囲

ホーム、ナビゲーション、モデルの試用画面と選択、実行設定、アップグレード画面、履歴、ビルド画面、アプリ、API キー、レート制限の一般的なラベルを翻訳します。ローカル辞書で表示を翻訳し、プロンプト、モデルの回答、エディターの内容、コードは変更しません。Google のヘルプ記事本文と辞書にない文字列は原文のままです。スクリプト自体はネットワーク要求を行いません。

訳抜けや表現上の問題は、ページのパスと元の表示テキストを添えて Issues で報告してください。

## 作者とライセンス

ap2332 と Codex が制作しました。AI で生成されたコードと翻訳を含み、v1.0.2 以降は No Attribution の追加許可を伴う Apache 2.0 を採用しています。全文は [LICENSE.md](LICENSE.md) を参照してください。
