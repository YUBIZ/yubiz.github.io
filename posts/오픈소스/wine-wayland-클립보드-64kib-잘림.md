---
title: "Wine 기여: Wayland 클립보드에서 64KiB 넘는 데이터가 잘리는 버그 보고"
date: "2026-11-28"
tags: [오픈소스, "Open Source", Wine, Wayland, 클립보드, 버그리포트]
---

# 개요

| 항목     | 내용                                                       |
| -------- | ---------------------------------------------------------- |
| 프로젝트 | [Wine](https://www.winehq.org/), 컴포넌트 `winewayland`    |
| 종류     | 신규 버그 보고                                             |
| 링크     | [Bug 60898](https://bugs.winehq.org/show_bug.cgi?id=60898) |
| 제출일   | 2026-11-28                                                 |

# 문제

Wine 프로그램이 클립보드에 64KiB보다 큰 데이터를 올리면, Wayland 앱에는 앞의 65,536바이트만 전달됩니다.
긴 텍스트나 스크린샷 같은 이미지를 붙여넣을 때 내용이 잘립니다.

# 기여 내용

- 패치하지 않은 Wine 11.0과 11.21에서 100,000바이트 텍스트를 클립보드에 올리는 테스트 프로그램으로 재현했습니다.
- Wayland 앱(`wl-paste`)과 Xwayland(`xclip`) 양쪽 모두 65,536바이트만 받았습니다.
- Wine 로그의 `write_all Failed to write all clipboard data, had 100000 bytes, wrote 65536 bytes` 경고를 첨부했습니다.
- 원인 분석: 데이터를 받는 앱이 넘겨준 파이프가 non-blocking일 수 있는데, 파이프 버퍼(64KiB)가 차서 `write()`가 `EAGAIN`을 내면 Wine이 전송을 멈춥니다.
- 파이프가 다시 쓰기 가능해질 때까지 기다렸다 이어 쓰면 전체가 전달되는 것을 개인 환경에서 확인하고, 그 방향을 문장으로 전달했습니다.

Wine은 LLM이 생성한 코드를 받지 않기 때문에([Developer FAQ](https://gitlab.winehq.org/wine/wine/-/wikis/Developer-FAQ#can-i-contribute-code-generated-by-a-large-language-model-llm-tool)) 코드는 첨부하지 않았습니다.
