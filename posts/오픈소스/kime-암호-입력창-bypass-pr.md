---
title: "kime 기여: 암호 입력창에서 키를 조합하지 않고 넘기는 PR"
date: "2026-12-21"
tags: [오픈소스, "Open Source", kime, Wayland, 한글, "Pull Request"]
---

# 개요

| 항목     | 내용                                                                    |
| -------- | ----------------------------------------------------------------------- |
| 프로젝트 | [kime](https://github.com/Riey/kime), Wayland 프런트엔드 `kime-wayland` |
| 종류     | 패치(Pull Request)                                                      |
| 링크     | [PR #832](https://github.com/Riey/kime/pull/832)                        |
| 제출일   | 2026-12-21                                                              |

# 문제

kime-wayland가 입력창의 content purpose를 무시해서, 한글 모드에서는 암호 입력창에도 한글이 조합되어 들어갔습니다.
보고한 이슈는 [Issue #831](https://github.com/Riey/kime/issues/831)입니다([기여 기록](/post/오픈소스/kime-암호-입력창-한글-조합/)).

# 기여 내용

- input-method-v2의 `content_type` 이벤트를 받아, 활성화 상태처럼 double-buffered로 다루어 `done`에서 적용하고 `activate`가 오면 초기화하도록 했습니다.
- input-method-v1(KWin)의 context `content_type` 이벤트도 같은 방식으로 처리했습니다.
- purpose가 `password`인 동안에는 키 입력과 키 반복이 엔진을 거치지 않고 그대로 앱에 전달됩니다.
- 저장소의 headless e2e 테스트에 W-06(GTK4 암호 입력창에서 한글 모드로 `gksrmf` 입력 → `gksrmf`, preedit 없음)을 추가했습니다. 수정 전에는 실패하고 수정 후에는 통과하며, Wayland e2e 7개가 모두 통과합니다.
- 실제 세션(wlroots 기반 컴포지터 + polkit 에이전트)에서 한글 모드로 polkit 인증이 되고 일반 입력창의 한글 입력도 그대로인 것을 확인했습니다.
- 저장소 관례에 맞춰 제목·커밋·CHANGELOG는 영어로, PR 본문은 한국어로 썼습니다. AI 도구의 도움을 받은 코드여서 커밋에 공동 작성자로 표기했습니다.
