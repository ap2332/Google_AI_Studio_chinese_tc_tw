# Google AI Studio 중국어 인터페이스

[English / All languages](README.md)

Google AI Studio 웹 버전의 사용자 스크립트로, 중국어 번체(대만)와 중국어 간체(중국)를 지원합니다. [Tampermonkey](https://www.tampermonkey.net/) 및 [Violentmonkey](https://violentmonkey.github.io/)에서 작동합니다.

## 설치 및 언어 전환

1. 두 스크립트 관리자 중 하나를 설치하고 [스크립트 설치](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js) 링크를 열어 설치를 확인하세요.
2. [Google AI Studio](https://aistudio.google.com/)를 여세요. 최초 설치 후에 이미 열려 있는 탭은 새로고침하세요.
3. 스크립트 관리자의 확장 프로그램 메뉴에서 **繁體中文（台灣）**, **简体中文（中国）**, **原始介面 / 原始界面**(원래 인터페이스) 중에서 선택하세요. 최초 기본값은 중국어 번체(대만)입니다. 변경 사항은 즉시 적용되고 다음 사용을 위해 저장됩니다.

## 번역 범위

홈, 탐색, 모델 체험 및 선택, 실행 설정, 업그레이드 대화상자, 기록, 빌드 페이지, 앱, API 키 및 요청 한도의 일반적인 레이블을 번역합니다. 로컬 사전으로 인터페이스만 번역하며 프롬프트, 모델 응답, 편집기 내용 및 코드는 그대로 둡니다. Google 도움말 본문과 사전에 없는 문자열은 원문으로 표시됩니다. 스크립트 자체는 네트워크 요청을 보내지 않습니다.

빠진 번역이나 어색한 표현은 페이지 경로와 원래 인터페이스 문구를 첨부해 Issues에 제보해 주세요.

## 제작 및 라이선스

ap2332와 Codex가 제작했습니다. AI로 생성한 코드와 번역이 포함됩니다. v1.0.2부터 No Attribution 추가 허가가 포함된 Apache 2.0을 적용합니다. 전체 조건은 [LICENSE.md](LICENSE.md)에 있습니다.
