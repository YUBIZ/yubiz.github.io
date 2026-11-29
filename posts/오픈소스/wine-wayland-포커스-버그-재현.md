---
title: "Wine 기여: Wayland에서 포커스를 잃어도 활성 창으로 남는 버그 재현"
date: "2026-11-28"
tags: [오픈소스, "Open Source", Wine, Wayland, 버그리포트]
---

# 개요

| 항목     | 내용                                                       |
| -------- | ---------------------------------------------------------- |
| 프로젝트 | [Wine](https://www.winehq.org/), 컴포넌트 `winewayland`    |
| 종류     | 기존 버그에 재현 정보 댓글                                 |
| 링크     | [Bug 59740](https://bugs.winehq.org/show_bug.cgi?id=59740) |
| 제출일   | 2026-11-28                                                 |

# 문제

Wine의 Wayland 드라이버에서는 다른 앱이 키보드 포커스를 가져가도 Wine 프로그램이 계속 자신을 활성 창으로 인식합니다.
`GetForegroundWindow()`가 여전히 자기 창을 돌려줍니다.
X11 드라이버는 이때 전경 창을 데스크톱 창으로 바꿉니다.

실제로 GNOME Wayland에서 카카오톡(Windows 클라이언트)을 쓸 때, 메인 창이 열려 있으면 다른 앱에서 작업하는 중에도 새 메시지 알림이 뜨지 않았습니다.
카카오톡이 사용자가 자기 창을 보고 있다고 판단하기 때문입니다.

# 기여 내용

- 패치하지 않은 Wine 11.0과 11.21에서 작은 테스트 프로그램으로 재현했습니다.
- 다른 앱이 포커스를 가져간 7~8초 동안 `GetForegroundWindow()`가 계속 테스트 창을 반환했습니다(11.0: 60회 중 60회, 11.21: 54회 중 54회).
- `keyboard_handle_leave`와 측정 결과가 담긴 로그를 첨부했습니다.
- X11 드라이버의 `focus_out()`과 같은 처리를 하면 알림이 정상으로 뜬다는 것을 개인 환경에서 확인하고, 그 방향을 문장으로 전달했습니다.

Wine은 LLM이 생성한 코드를 받지 않기 때문에([Developer FAQ](https://gitlab.winehq.org/wine/wine/-/wikis/Developer-FAQ#can-i-contribute-code-generated-by-a-large-language-model-llm-tool)) 코드는 첨부하지 않았습니다.
