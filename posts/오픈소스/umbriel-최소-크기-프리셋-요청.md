---
title: "Umbriel 기여: 최소 크기에 걸린 열을 프리셋 비율에 맞추는 설정 요청"
date: "2026-12-26"
tags: [오픈소스, "Open Source", Umbriel, Wayland, "기능 요청"]
---

# 개요

| 항목     | 내용                                                                                                                                                      |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 프로젝트 | [Umbriel](https://github.com/noctalia-dev/umbriel)                                                                                                        |
| 종류     | 기능 요청 이슈                                                                                                                                            |
| 링크     | [#1389 Scrolling: snap a column to the next extent preset when a window's minimum size does not fit](https://github.com/noctalia-dev/umbriel/issues/1389) |
| 제출일   | 2026-12-26                                                                                                                                                |

# 문제

Umbriel의 스크롤 레이아웃에서 창의 최소 너비가 열보다 크면, 열은 딱 그 최소 너비만큼 넓어집니다.
너비 1920인 화면에서 열을 절반으로 쓸 때 최소 너비가 1024인 Unity Hub를 열면 열 너비가 960이 아니라 1024가 됩니다.
`extent_presets`의 어느 비율과도 맞지 않아 옆 열의 일부가 화면 밖으로 밀립니다.

창 규칙으로 고치려면 앱마다 규칙을 만들고 최소 크기를 미리 알아야 합니다.
`umbriel subscribe`로 창이 열리는 것을 보고 `window-set-primary-extent`로 고치는 스크립트도 써 봤지만,
이 명령은 포커스된 창에만 적용됩니다.
앱을 연 직후 다른 창이나 워크스페이스로 옮기면 엉뚱한 창의 크기를 바꾸거나 돌아올 때까지 기다려야 합니다.

# 기여 내용

- 최소 크기가 들어가는 가장 작은 `extent_presets` 비율로 열을 맞추는 선택 설정을 제안했습니다.
  위의 예에서는 열이 2/3로 열립니다. 맞는 비율이 없으면 지금처럼 동작하고, 기본 동작은 바꾸지 않습니다.
- 레이아웃이 최소 크기를 반영하는 단계에서 처리하면 포커스나 워크스페이스와 관계없이 처음부터 맞는 크기가 된다고 설명했습니다.
- 더 작은 대안으로, `window-move-to`처럼 `window-set-primary-extent`도 `--window <window-id>`를 받게 하는 방법을 덧붙였습니다.

Umbriel에 보낸 다른 기여는 [최대화 상태 PR](/post/오픈소스/umbriel-최대화-상태-pr/)에 정리했습니다.
