---
title: "polkit 기여: 한국어 번역 추가"
date: "2026-12-23"
tags: [오픈소스, "Open Source", polkit, 번역, 한글, "Pull Request"]
---

# 개요

| 항목     | 내용                                                                         |
| -------- | ---------------------------------------------------------------------------- |
| 프로젝트 | [polkit](https://github.com/polkit-org/polkit)                               |
| 종류     | Pull Request (번역)                                                          |
| 링크     | [#752 Add Korean translation](https://github.com/polkit-org/polkit/pull/752) |
| 제출일   | 2026-12-23                                                                   |

# 문제

polkit은 리눅스 데스크톱에서 관리자 권한이 필요한 작업을 허락할지 묻는 구성 요소입니다. `pkexec`으로 프로그램을 실행하면 뜨는 인증 창의 설명도 polkit이 보냅니다.

polkit에는 번역이 28가지 있었지만 한국어는 없었습니다. 그래서 한국어 데스크톱에서도 "Authentication is needed to run ... as the super user"라는 문장만 영어로 나왔습니다.

# 기여 내용

- polkit의 28문장을 모두 번역했습니다. 인증 창의 문장은 "관리자 권한으로 ... 명령을 실행하려면 인증이 필요합니다"가 됩니다.
- 명령줄 도구의 도움말은 한글의 폭에 맞춰 설명이 시작하는 열을 맞췄습니다.
- gettext로 형식을 검사하고 빠진 문장이 없는지 확인했습니다. 한국어로 설정한 가상 머신에서 인증 창에 번역이 나오는지도 확인했습니다.
- polkit의 규칙에 따라, 번역 초안에 AI 도구를 썼고 문장은 직접 검토했다고 PR 본문에 적었습니다.

NixOS에서는 이 번역만으로는 부족해서, polkit이 번역 파일을 찾게 하는 수정을 [따로 보냈습니다](/post/오픈소스/polkit-번역-위치-pr/).
