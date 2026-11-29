---
title: "Wine 기여: Wayland 클립보드로 비트맵 이미지를 붙여넣을 수 없는 버그 보고"
date: "2026-11-28"
tags: [오픈소스, "Open Source", Wine, Wayland, 클립보드, 버그리포트]
---

# 개요

| 항목     | 내용                                                       |
| -------- | ---------------------------------------------------------- |
| 프로젝트 | [Wine](https://www.winehq.org/), 컴포넌트 `winewayland`    |
| 종류     | 신규 버그 보고                                             |
| 링크     | [Bug 60899](https://bugs.winehq.org/show_bug.cgi?id=60899) |
| 제출일   | 2026-11-28                                                 |

# 문제

Windows 프로그램은 이미지를 복사할 때 클립보드에 `CF_BITMAP`이나 `CF_DIB`만 올리는 경우가 많습니다.
카카오톡도 이미지를 복사하면 `CF_BITMAP`만 올립니다.
Wine의 Wayland 드라이버는 이 형식에 대응하는 MIME 타입을 내놓지 않아서, Firefox 같은 Wayland 앱에 이미지를 붙여넣을 수 없습니다.

# 기여 내용

- 패치하지 않은 Wine 11.0과 11.21에서 클립보드에 `CF_BITMAP`만 올리는 테스트 프로그램으로 재현했습니다.
- `wl-paste --list-types`에는 Wine 내부 표시인 `application/x.winewayland.tag`만 보였습니다.
- 원인 분석: Wayland 드라이버의 클립보드 형식 표에 `CF_DIB` 항목이 없고, `image/png`는 등록 형식 `PNG`에만 연결돼 있습니다. X11 드라이버는 `CF_DIB`를 `image/bmp`로 내보냅니다.
- DIB를 `image/png`로 내보내면 카카오톡 이미지를 Firefox에 붙여넣을 수 있다는 것을 개인 환경에서 확인하고, 그 방향을 문장으로 전달했습니다.
- 큰 이미지는 [64KiB 잘림 버그](/post/오픈소스/wine-wayland-클립보드-64kib-잘림/)에도 걸린다는 점을 함께 적었습니다.

Wine은 LLM이 생성한 코드를 받지 않기 때문에([Developer FAQ](https://gitlab.winehq.org/wine/wine/-/wikis/Developer-FAQ#can-i-contribute-code-generated-by-a-large-language-model-llm-tool)) 코드는 첨부하지 않았습니다.
