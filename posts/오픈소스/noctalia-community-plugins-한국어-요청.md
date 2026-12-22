---
title: "Noctalia 기여: community-plugins 번역에 한국어 추가 요청"
date: "2026-12-23"
tags: [오픈소스, "Open Source", Noctalia, 번역, "기능 요청"]
---

# 개요

| 항목     | 내용                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 프로젝트 | [Noctalia](https://github.com/noctalia-dev/noctalia), [Noctalia Translate](https://i18n.noctalia.dev)                                |
| 종류     | 기능 요청 이슈                                                                                                                       |
| 링크     | [#5910 Add Korean (ko) to the community-plugins project on Noctalia Translate](https://github.com/noctalia-dev/noctalia/issues/5910) |
| 제출일   | 2026-12-23                                                                                                                           |

# 문제

Noctalia의 번역은 Noctalia Translate에서 프로젝트별로 관리됩니다.
`noctalia`, `official-plugins`, `luciole` 프로젝트에는 한국어가 있지만 `community-plugins` 프로젝트에는 없어서,
셸을 한국어로 써도 커뮤니티 플러그인은 영어로 나옵니다.
예를 들어 제어 센터에서 한국어 타일 사이에 Lid Guard 플러그인의 "Lid Guard On"만 영어로 보였습니다.

community-plugins 저장소는 영어 이외의 번역을 PR로 받지 않고 Noctalia Translate에서만 받기 때문에,
`ko.json`을 PR로 보내는 대신 번역 프로젝트에 한국어를 추가해 달라고 요청했습니다.

# 기여 내용

- 각 Translate 프로젝트가 제공하는 언어를 확인해 `community-plugins`에만 한국어가 빠져 있음을 이슈에 적었습니다.
- 번역 기여 경로가 Translate뿐이라는 community-plugins README의 규칙을 근거로 들었습니다.
- 한국어가 추가되면 Lid Guard부터 직접 번역하고 이후 한국어 문자열을 검토하겠다고 제안했습니다.

같은 날 보낸 Lid Guard PR은 [Noctalia 기여: Lid Guard 플러그인에 OSD 알림 옵션 추가](/post/오픈소스/noctalia-lid-guard-osd-pr/)에 정리했습니다.
