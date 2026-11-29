---
title: "Blazor WebAssembly 프로젝트에 Tailwind CSS v4.0 적용하기"
date: "2026-09-10"
tags: [.NET, Blazor, "Blazor WebAssembly", "Tailwind CSS", Tailwind, CSS, Gulp]
---

# 개요

Blazor WebAssembly 프로젝트에 Tailwind CSS v4.0을 적용하는 방법을 설명합니다.

이 글은 Windows를 기준으로 작성했습니다.
다른 OS에서는 일부 명령이 다를 수 있습니다.

# 환경 구성하기

먼저 `npm`이 필요합니다.
`npm`은 `Node.js`를 설치할 때 함께 설치됩니다.

프로젝트 디렉터리로 이동한 뒤, 아래 명령어를 실행합니다.

```sh
npm install tailwindcss @tailwindcss/cli
```

# 적용하기

`app.css` 파일의 맨 위에 아래 내용을 추가합니다.

```css
@import "tailwindcss";
```

Tailwind CSS는 표준 CSS로 변환해야 사용할 수 있습니다.
아래 명령어를 실행해 표준 CSS로 변환합니다.

```sh
npx @tailwindcss/cli -i wwwroot/css/app.css -o wwwroot/css/app.gen.css --minify
```

`index.html`에서 기존의 `app.css`를 `app.gen.css`로 바꿉니다.

```html
<link rel="stylesheet" href="css/app.gen.css" />
```

이제 프로젝트에서 Tailwind CSS를 사용할 수 있습니다.

# CSS 격리

Blazor에는 CSS 격리라는 기능이 있습니다.
컴포넌트마다 별도의 CSS 파일을 만들어 스타일을 정의하는 기능으로, 스타일이 서로 충돌하는 문제를 피할 수 있습니다.

다만 Tailwind CSS는 이런 CSS 모듈 방식과 함께 쓰지 않기를 권장합니다.
그래도 함께 써야 한다면 아래 방법을 사용합니다.

## 기본 스타일 사용하기

격리된 CSS에서 Tailwind CSS를 사용하려면 각 파일의 맨 위에 아래 내용을 추가합니다.

```css
@reference "tailwindcss";
```

격리된 CSS도 표준 CSS로 변환해야 합니다.
하지만 파일마다 따로 변환하는 것은 비효율적이므로 다른 방법을 사용합니다.

격리된 CSS는 빌드할 때 모두 `{AssemblyName}.styles.css` 파일 하나로 합쳐집니다.
이 파일은 현재 빌드 구성에 맞는 빌드 출력 경로의 `scopedcss/bundle` 폴더에 있으며, 이 파일을 변환하면 됩니다.

다만 매번 수동으로 변환하기는 번거로우므로, 뒤에서 설명할 자동화 방법을 사용합니다.

## 사용자 정의 스타일 사용하기

Tailwind CSS에서는 다양한 사용자 정의 스타일을 정의할 수 있습니다.

격리된 CSS는 개별적으로 처리되기 때문에, 전역 CSS에 정의한 사용자 정의 스타일을 알지 못합니다.
그래서 스타일이 정의된 전역 CSS를 참조해야 합니다.

각 파일의 맨 위에 `@reference "tailwindcss";` 대신 아래 내용을 추가합니다.

```css
@reference "../../../../../wwwroot/css/app.css";
```

참조 경로가 복잡한 이유는, 파일이 `{AssemblyName}.styles.css`로 합쳐진 뒤에 변환되기 때문입니다.
그래서 경로의 기준이 원본 파일이 아니라 합쳐진 파일의 위치가 됩니다.

# 빌드 시 자동으로 변환하기

빌드할 때마다 수동으로 변환하기는 번거로우니, 빌드 후 자동으로 변환되도록 프로젝트 파일에 아래 내용을 추가합니다.

```xml
<Target Name="PostBuild" AfterTargets="PostBuildEvent">
  <Exec Command="npx @tailwindcss/cli -i wwwroot/css/app.css -o wwwroot/css/app.gen.css --minify" />
  <Exec Command="npx @tailwindcss/cli -i obj/$(ConfigurationName)/$(TargetFramework)/scopedcss/bundle/$(ProjectName).styles.css -o obj/$(ConfigurationName)/$(TargetFramework)/scopedcss/bundle/$(ProjectName).styles.css --minify" />
</Target>
```

# 핫 리로드

Blazor에는 앱을 다시 시작하지 않고도 코드 변경 사항을 적용하는 핫 리로드 기능이 있습니다.
Tailwind CSS와도 함께 사용할 수 있습니다.

Tailwind CSS는 최적화를 위해 사용하지 않는 스타일을 결과물에 포함하지 않습니다.
그래서 이전에 쓰지 않던 유틸리티 클래스를 새로 사용하면 CSS를 다시 변환해야 합니다.

## 일반 CSS 파일 변환하기

일반 CSS 파일이 바뀌면 앞에서 사용한 명령어를 다시 실행하면 됩니다.
매번 직접 실행하기는 번거로우니, `--watch` 옵션을 추가해 변경될 때마다 자동으로 변환되도록 합니다.

```sh
npx @tailwindcss/cli -i wwwroot/css/app.css -o wwwroot/css/app.gen.css --minify --watch
```

이 명령어를 실행해 두면 변경 사항을 감시하다가 자동으로 변환합니다.

## 격리된 CSS 파일 변환하기

격리된 CSS 파일이 바뀌면, 변환되지 않은 원본이 `{AssemblyName}.styles.css`의 내용을 덮어씁니다.
그래서 `{AssemblyName}.styles.css`를 다시 변환해야 하는데, 여기에 문제가 있습니다.
앞에서 사용한 명령어는 MSBuild의 매크로 변수를 사용하기 때문에, 따로 실행하려면 전체 경로를 직접 써야 합니다.

빌드 구성이 바뀔 때마다 경로를 고칠 수는 없으니, MSBuild를 통해 실행하는 방법을 사용합니다.

먼저 프로젝트 파일에 아래 내용을 추가합니다.

```xml
<Target Name="Watch">
  <Exec Command="start npx @tailwindcss/cli -i obj/$(ConfigurationName)/$(TargetFramework)/scopedcss/bundle/$(ProjectName).styles.css -o obj/$(ConfigurationName)/$(TargetFramework)/scopedcss/bundle/$(ProjectName).styles.css --minify --watch" />
</Target>
```

그다음 아래 명령어를 실행합니다.

```sh
dotnet build -t:Watch -p:SkipBuild=true
```

사소한 문제가 하나 있는데, 이 경우 변경 사항은 브라우저를 새로고침해야 반영됩니다.

## 일반 CSS와 격리된 CSS 함께 감시하기

`Watch` 타깃을 아래처럼 바꾸면 일반 CSS와 격리된 CSS의 변경 사항을 동시에 감시할 수 있습니다.
Windows 터미널(`wt`)에서 창을 둘로 나눠 각각 감시합니다.

```xml
<Target Name="Watch">
  <Exec Command="wt -d $(ProjectDir) powershell npx @tailwindcss/cli -i wwwroot/css/app.css -o wwwroot/css/app.gen.css --minify --watch; split-pane -d $(ProjectDir) -V powershell npx @tailwindcss/cli -i obj/$(ConfigurationName)/$(TargetFramework)/scopedcss/bundle/$(ProjectName).styles.css -o obj/$(ConfigurationName)/$(TargetFramework)/scopedcss/bundle/$(ProjectName).styles.css --minify --watch" />
</Target>
```

이제 `Watch`를 실행하면 터미널 창이 열립니다.
이 창을 닫으면 감시도 멈춥니다.

## 프로젝트를 열 때 감시 시작하기

Visual Studio를 사용한다면, 프로젝트를 열 때 감시가 자동으로 시작되게 할 수 있습니다.

먼저 프로젝트 디렉터리로 이동한 뒤, 아래 명령어를 실행합니다.

```sh
npm install --save-dev gulp
```

다음으로 프로젝트 디렉터리에 `gulpfile.js`를 추가하고, 아래와 같이 작성합니다.

```js
const { spawn } = require("child_process");

exports.watch = function (cb) {
  const child = spawn("dotnet", ["build", "-t:Watch", "-p:SkipBuild=true"], {
    detached: true,
    stdio: "ignore",
  });

  child.unref();

  cb();
};
```

이제 작업 러너 탐색기 창을 엽니다.
작업 러너 탐색기는 `보기 > 다른 창 > 작업 러너 탐색기` 메뉴로 열 수 있습니다.

![작업 러너 탐색기 메뉴 위치 이미지](/images/blazor-tailwind/task-runner-menu.png)

`watch`를 우클릭하고, 컨텍스트 메뉴에서 `바인딩 > 프로젝트 열기`로 바인딩합니다.

![작업 러너 탐색기 바인딩 이미지](/images/blazor-tailwind/task-runner-binding.png)

# 마무리

Tailwind CSS v4.0이 나온 지 얼마 되지 않아 관련 자료를 찾기가 어려웠습니다.
Blazor 자체도 생각보다 사용자가 적어서, Tailwind CSS와 함께 쓴 사례가 더 드물었던 것 같습니다.

언젠가 Visual Studio나 Blazor 프로젝트 템플릿에서 직접 지원해 주면 좋겠습니다.

# 참고

- [Tailwind CLI 설치 문서](https://tailwindcss.com/docs/installation/tailwind-cli)
- [Gulp 문서](https://gulpjs.com/docs/en/getting-started/quick-start)
