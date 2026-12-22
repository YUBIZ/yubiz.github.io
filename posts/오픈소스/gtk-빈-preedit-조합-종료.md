---
title: "GTK 기여: 빈 preedit 문자열에 조합이 끝나지 않는 버그 보고"
date: "2026-12-22"
tags: [오픈소스, "Open Source", GTK, Wayland, 한글, 입력기, 버그리포트]
---

# 개요

| 항목     | 내용                                                                                    |
| -------- | --------------------------------------------------------------------------------------- |
| 프로젝트 | [GTK](https://gitlab.gnome.org/GNOME/gtk), Wayland 입력기 연동(`gtkimcontextwayland.c`) |
| 종류     | 신규 버그 보고                                                                          |
| 링크     | [Issue #8645](https://gitlab.gnome.org/GNOME/gtk/-/work_items/8645)                     |
| 제출일   | 2026-12-22                                                                              |

# 문제

Ghostty에서 한글을 조합하다 Backspace로 마지막 자모까지 지우면, 그 뒤로 Enter, Backspace, 방향키가 아무 동작도 하지 않았습니다. 다음 글자를 쳐서 조합이 끝나야 다시 동작했습니다.

입력기(kime)는 마지막 자모를 지울 때 preedit를 빈 문자열로 보내고, 컴포지터는 이를 text-input-v3의 `preedit_string("")`로 앱에 넘깁니다. text-input-v3에서 preedit의 초기값은 빈 문자열이라 이는 "조합 없음"과 같아야 합니다. 하지만 GTK4는 NULL일 때만 `preedit-end`를 내므로, 빈 문자열을 받으면 조합이 끝나지 않은 상태로 남습니다. Ghostty는 조합 중에는 키를 보내지 않아서 위 증상이 나타났습니다.

# 기여 내용

- Wayland 메시지를 기록해 컴포지터가 `preedit_string("")`을 보낸 뒤 키 이벤트가 앱까지 도착하는데도 버려지는 것을 확인하고, kime, 컴포지터, GTK, Ghostty 중 어디서 상태가 어긋나는지 따라갔습니다.
- Ghostty 없이 GTK만으로 재현되도록, 입력기 신호(`preedit-start`, `preedit-changed`, `preedit-end`, `commit`)를 출력하는 작은 C 예제를 만들어 이슈에 넣었습니다.
- GTK 4.24.1에서 빈 문자열을 NULL로 받도록 고친 판을 빌드해 같은 예제로 돌렸고, `preedit-end`와 다음 조합의 `preedit-start`가 정상적으로 나오는 출력을 기대 결과로 첨부했습니다. 수정은 이슈 규칙에 따라 패치 없이 설명만 적었습니다.
- GTK의 AI 기여 정책에 따라 AI 도구를 사용했다는 사실을 본문에 밝혔습니다.
