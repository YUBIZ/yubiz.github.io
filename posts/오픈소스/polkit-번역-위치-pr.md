---
title: "polkit 기여: NixOS에서 번역이 나오지 않는 문제 수정"
date: "2026-12-23"
tags: [오픈소스, "Open Source", polkit, NixOS, gettext, "Pull Request"]
---

# 개요

| 항목     | 내용                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------- |
| 프로젝트 | [polkit](https://github.com/polkit-org/polkit)                                                                |
| 종류     | Pull Request (버그 수정)                                                                                      |
| 링크     | [#753 polkitd: find the translations where they are installed](https://github.com/polkit-org/polkit/pull/753) |
| 제출일   | 2026-12-23                                                                                                    |

# 문제

[polkit의 한국어 번역](/post/오픈소스/polkit-한국어-번역-pr/)을 만들어 NixOS에 적용했는데, `pkexec`의 인증 창에는 여전히 영어 문장이 나왔습니다. 번역 파일은 제대로 설치되어 있었습니다.

프로그램은 gettext에 번역 파일의 위치를 알려 주어야 합니다. polkit의 데몬(polkitd)은 이 과정을 빠뜨렸고, 그러면 gettext는 C 라이브러리의 기본 폴더를 찾아봅니다. 보통의 배포판에서는 둘 다 `/usr/share/locale`이라 문제가 드러나지 않습니다. NixOS는 패키지마다 설치 경로가 달라서 polkit의 번역을 찾지 못했습니다.

# 기여 내용

- polkitd가 시작할 때 빌드 설정에 정해진 번역 폴더를 gettext에 알려 주도록 했습니다. 두 파일에 여섯 줄을 더한 수정입니다.
- 한국어로 설정한 NixOS 가상 머신에서 `pkexec`을 실행해, 수정하기 전에는 영어로 나오던 문장이 수정한 뒤에는 한국어로 나오는 것을 확인했습니다.
- 최신 소스에 적용해 polkit의 자체 시험을 통과했습니다.
- 비슷한 증상을 다룬 기존 이슈([#597](https://github.com/polkit-org/polkit/issues/597))는 원인이 달라 이 수정으로 고쳐지지 않는다고 본문에 적었습니다.
- polkit의 규칙에 따라 AI 도구를 어디에 썼는지 PR 본문에 밝혔습니다.
