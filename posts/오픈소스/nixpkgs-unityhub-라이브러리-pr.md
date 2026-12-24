---
title: "nixpkgs 기여: Unity 6000.6 셰이더 컴파일러가 실행되지 않는 문제 수정 PR"
date: "2026-12-24"
tags: [오픈소스, "Open Source", nixpkgs, NixOS, Unity, "Pull Request"]
---

# 개요

| 항목     | 내용                                                            |
| -------- | --------------------------------------------------------------- |
| 프로젝트 | [nixpkgs](https://github.com/NixOS/nixpkgs), 패키지 `unityhub`  |
| 종류     | Pull Request                                                    |
| 링크     | [PR #606744](https://github.com/NixOS/nixpkgs/pull/606744)      |
| 관련     | [Issue #561247](https://github.com/NixOS/nixpkgs/issues/561247) |
| 제출일   | 2026-12-24                                                      |

# 문제

NixOS에서 Unity 6000.6으로 새 프로젝트를 만들면 셰이더 컴파일러가 `libtinfo.so.6`을 찾지 못해 실행되지 않고, 에디터는 기다리다 종료됩니다.

nixpkgs의 `ncurses`에서 `libtinfo.so.6`은 `libncursesw.so.6`을 가리키는 심볼릭 링크입니다. `ldconfig`는 라이브러리를 파일 이름이 아니라 SONAME으로 등록하므로, `unityhub`의 FHS 환경에 `ncurses`를 넣어도 `libtinfo.so.6`이라는 이름으로는 찾을 수 없습니다.

Android Build Support의 도구들도 `libncurses.so.5`, `libpython3.11.so.1.0` 같은 라이브러리가 없어 실행되지 않았습니다.

# 기여 내용

- `ncurses`를 `withTermlib`로 빌드해, SONAME이 `libtinfo.so.6`인 실제 라이브러리를 FHS 환경에 넣었습니다.
- Android Build Support에 필요한 `ncurses5`, `python311`, `libxcrypt-legacy`, `libxi`, `libxrender`를 추가했습니다.
- Unity 6000.6.10f1로 새 프로젝트를 만들어 비교했습니다. 수정 전에는 약 4분 뒤 실패했고, 수정 후에는 셰이더 컴파일러가 연결되고 정상적으로 끝났습니다.
- NDK의 `lldb`와 SDK 빌드 도구의 `llvm-rs-cc`가 수정 전에는 실행되지 않고 수정 후에는 실행되는 것을 확인했습니다. Android 앱 전체 빌드는 확인하지 않았습니다.
- nixpkgs의 AI 정책에 따라 커밋에 `Assisted-by`를 적고, 직접 쓴 한국어 설명을 기계 번역했다는 사실과 원문을 본문에 밝혔습니다.
