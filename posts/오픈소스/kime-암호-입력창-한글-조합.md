---
title: "kime 기여: 한글 모드에서 암호 입력창에 한글이 조합되는 버그 보고"
date: "2026-12-21"
tags: [오픈소스, "Open Source", kime, Wayland, 한글, 버그리포트]
---

# 개요

| 항목     | 내용                                                                    |
| -------- | ----------------------------------------------------------------------- |
| 프로젝트 | [kime](https://github.com/Riey/kime), Wayland 프런트엔드 `kime-wayland` |
| 종류     | 신규 버그 보고                                                          |
| 링크     | [Issue #831](https://github.com/Riey/kime/issues/831)                   |
| 제출일   | 2026-12-21                                                              |

# 문제

한글 모드에서 암호 입력창에 암호를 치면 영문 대신 한글로 조합되어 들어갑니다(`gksrmf` → `한글`).
Wayland에서 polkit 인증 창에 암호를 넣다가 인증이 계속 실패해서 발견했습니다.

# 기여 내용

- 암호 입력창이 알리는 정보가 어디서 끊기는지 따라갔습니다. 입력창은 text-input-v3로 content purpose `password`를 보내고, 컴포지터는 이를 input-method-v2의 `content_type` 이벤트로 입력기에 넘기는데, kime-wayland가 이 이벤트를 처리하지 않고 버리고 있었습니다.
- GTK4 암호 입력창(`Gtk.Entry`, input purpose `PASSWORD`)에서도 같은 현상이 재현된다는 것과 원인, 환경을 이슈로 정리했습니다.
- 수정은 [PR #832](https://github.com/Riey/kime/pull/832)로 올렸습니다([기여 기록](/post/오픈소스/kime-암호-입력창-bypass-pr/)).
