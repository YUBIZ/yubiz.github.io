---
title: "Noctalia 기여: Lid Guard 플러그인에 OSD 알림 옵션 추가"
date: "2026-12-23"
tags: [오픈소스, "Open Source", Noctalia, "community-plugins", "Pull Request"]
---

# 개요

| 항목     | 내용                                                                                                                |
| -------- | ------------------------------------------------------------------------------------------------------------------- |
| 프로젝트 | [Noctalia community-plugins](https://github.com/noctalia-dev/community-plugins), 플러그인 `8bury/lid-guard`         |
| 종류     | Pull Request (기능 추가)                                                                                            |
| 링크     | [#1933 feat(lid-guard): optional OSD feedback (1.1.0)](https://github.com/noctalia-dev/community-plugins/pull/1933) |
| 제출일   | 2026-12-23                                                                                                          |

# 문제

Lid Guard는 노트북 덮개를 닫아도 절전하지 않게 하는 Noctalia 플러그인입니다.
켜고 끌 때마다 알림(notification)을 띄우는데, Noctalia에 내장된 카페인은 같은 종류의 상태 변경을 화면 위 OSD로 짧게 보여 줍니다.
비슷한 토글인데 하나는 알림 목록에 쌓이고 하나는 OSD로 지나가서 동작이 어긋났습니다.

# 기여 내용

- `feedback` 설정을 추가했습니다. `notification`(기존 동작, 기본값), `osd`, `none` 중에서 고릅니다.
- `osd`를 고르면 켤 때 `shield-lock` 아이콘과 "Lid Guard on", 끌 때 흐린 `shield-off` 아이콘과 "Lid Guard off"를 카페인 OSD와 같은 자리에 띄웁니다. 오류는 계속 알림으로 보냅니다.
- OSD API(`noctalia.osd.show`)가 생긴 수준에 맞춰 `plugin_api`를 3에서 39로, 버전을 1.1.0으로 올리고 README에 설정을 문서화했습니다.
- Umbriel 위의 Noctalia 5.8.0에서 IPC로 켜고 끄며 OSD와 systemd 사용자 서비스 상태를 확인했고, 스크린숏을 PR에 첨부했습니다.
- AI 코딩 도우미의 도움을 받아 작성했고, 그 사실을 PR 본문에 밝혔습니다.

같은 날 올린 한국어 번역 요청은 [Noctalia 기여: community-plugins 번역에 한국어 추가 요청](/post/오픈소스/noctalia-community-plugins-한국어-요청/)에 정리했습니다.
