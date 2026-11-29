---
title: "UMG 프레임워크의 생명주기"
date: "2026-10-01"
tags: [Unreal]
---

# 개요

UMG(Unreal Motion Graphics)의 위젯 하나에는 수명이 서로 다른 두 객체가 얽혀 있습니다. `UObject`인 `UUserWidget`과, 실제로 화면에 그려지는 Slate 위젯(`SWidget`)입니다.
이 둘을 구분하지 않으면 "화면에서 지웠는데 왜 아직 살아 있지?", "`NativeConstruct`가 왜 또 불리지?" 같은 문제를 만나게 됩니다.
이 글에서는 두 수명을 나누어 생성부터 소멸까지의 흐름을 정리합니다.

# UMG와 Slate

| 구분                           | 역할                             | 수명 관리                   |
| ------------------------------ | -------------------------------- | --------------------------- |
| Slate (`SWidget`)              | 레이아웃, 렌더링, 입력 처리      | `TSharedPtr` 등 참조 카운트 |
| UMG (`UWidget`, `UUserWidget`) | 블루프린트·에디터 연동, 프로퍼티 | `UObject` 가비지 컬렉션(GC) |

UMG 위젯은 Slate 위젯을 감싸는 `UObject` 계층입니다. 화면에 표시될 때 Slate 위젯이 만들어지고, 화면에서 빠지면 Slate 위젯은 해제될 수 있습니다.
하지만 `UUserWidget` 객체는 그와 상관없이 GC 규칙에 따라 계속 살아 있을 수 있습니다. 즉 **"화면에서 제거"와 "객체 소멸"은 별개의 사건**입니다.

# 생명주기 흐름

| 단계      | 이벤트                                 | 호출 횟수      | 용도                                             |
| --------- | -------------------------------------- | -------------- | ------------------------------------------------ |
| 생성      | `CreateWidget` → `NativeOnInitialized` | 인스턴스당 1회 | 일회성 초기화, 위젯 참조 확보, 델리게이트 바인딩 |
| 화면 구성 | `RebuildWidget` → `NativeConstruct`    | 구성될 때마다  | 화면에 보일 때 필요한 상태 세팅                  |
| 갱신      | `NativeTick`                           | 매 프레임      | 필요한 경우에만 사용                             |
| 화면 해제 | `NativeDestruct`                       | 해제될 때마다  | `NativeConstruct`에서 한 작업의 정리             |
| 소멸      | GC → `BeginDestroy`                    | 1회            | `UObject` 차원의 정리                            |

## 1. 생성: `NativeOnInitialized`

`CreateWidget`은 `UUserWidget` 객체를 만들고 위젯 트리를 구성한 뒤 `NativeOnInitialized`를 호출합니다.
이 시점에는 `BindWidget`으로 연결한 하위 위젯 포인터를 쓸 수 있고, 인스턴스당 한 번만 실행되므로 일회성 초기화에 알맞습니다.
다만 아직 화면에 붙기 전이므로 Slate 위젯이 있다고 가정하면 안 됩니다.

## 2. 화면 구성: `NativeConstruct`

위젯이 `AddToViewport`로 화면에 붙거나 다른 위젯 트리에 들어가면 Slate 위젯이 만들어지고(`RebuildWidget`), 그 뒤 `NativeConstruct`가 호출됩니다.
핵심은 **여러 번 호출될 수 있다**는 점입니다. 제거했다가 다시 붙이면 매번 다시 호출되므로, 이 함수의 내용은 여러 번 실행돼도 안전해야 합니다.

## 3. 화면 해제: `NativeDestruct`

`RemoveFromParent`로 위젯이 계층에서 빠지면 Slate 리소스가 해제되고 `NativeDestruct`가 호출됩니다. (`RemoveFromViewport`는 UE 5.1부터 지원 중단되었고 `RemoveFromParent`를 쓰면 됩니다.)
이름 때문에 `UObject`의 소멸자처럼 오해하기 쉽지만, 실제로는 "화면에서 내려갔다"는 알림에 가깝습니다. 이후 같은 인스턴스를 다시 붙이면 `NativeConstruct`가 또 호출됩니다.

## 4. 소멸: GC

`UUserWidget`이 실제로 사라지는 시점은 화면에서 제거할 때가 아니라 **도달 가능한 참조가 모두 없어져 GC가 수거할 때**입니다.

- 뷰포트나 부모 위젯에 붙어 있는 동안은 Slate 쪽 래퍼(`SObjectWidget`)가 `UUserWidget`을 GC 참조로 잡고 있어서 살아 있습니다.
- 화면에서 제거한 뒤에도, 다른 `UObject`의 `UPROPERTY` 참조가 남아 있으면 계속 살아 있습니다.
- 참조가 모두 사라지면 다음 GC 때 수거되며, 그 시점은 GC 실행 주기에 달려 있습니다.

따라서 위젯을 다시 쓸 계획이라면 `UPROPERTY`로 들고 있다가 다시 붙이면 되고, 완전히 버릴 계획이라면 제거한 뒤 참조도 `nullptr`로 비워야 합니다.

# 코드 예시: 바인딩과 정리 짝 맞추기

`NativeConstruct`가 반복 호출될 수 있으므로 바인딩과 해제를 짝으로 맞춥니다.

```cpp
void UMyHUDWidget::NativeOnInitialized()
{
    Super::NativeOnInitialized();

    // 인스턴스당 1회: 위젯 자체의 이벤트는 여기서 바인딩
    CloseButton->OnClicked.AddDynamic(this, &UMyHUDWidget::HandleCloseClicked);
}

void UMyHUDWidget::NativeConstruct()
{
    Super::NativeConstruct();

    // 화면에 붙을 때마다 실행되므로 외부 이벤트 구독은 NativeDestruct의 해제와 짝을 맞춘다
    if (UMyScoreSubsystem* Score = ULocalPlayer::GetSubsystem<UMyScoreSubsystem>(GetOwningLocalPlayer()))
    {
        ScoreHandle = Score->OnScoreChanged.AddUObject(this, &UMyHUDWidget::HandleScoreChanged);
    }
}

void UMyHUDWidget::NativeDestruct()
{
    // NativeConstruct에서 한 구독을 해제
    if (UMyScoreSubsystem* Score = ULocalPlayer::GetSubsystem<UMyScoreSubsystem>(GetOwningLocalPlayer()))
    {
        Score->OnScoreChanged.Remove(ScoreHandle);
    }

    Super::NativeDestruct();
}
```

`NativeOnInitialized`에서 바인딩한 하위 위젯의 이벤트는 위젯 인스턴스와 수명이 같으므로 따로 해제하지 않아도 됩니다.
반면 수명이 더 긴 외부 객체의 델리게이트는 `NativeConstruct`/`NativeDestruct` 쌍으로 관리하는 편이 안전합니다.
`ULocalPlayer::GetSubsystem`은 로컬 플레이어가 없으면 `nullptr`을 돌려주므로, 소유 플레이어가 없는 위젯에서도 안전합니다.

# 커스텀 `UWidget`을 만들 때

`UWidget`을 직접 상속해 Slate 위젯을 멤버로 들고 있다면 `ReleaseSlateResources`를 오버라이드해서 참조를 놓아주어야 합니다.

```cpp
void UMyCustomWidget::ReleaseSlateResources(bool bReleaseChildren)
{
    Super::ReleaseSlateResources(bReleaseChildren);
    MySlateWidget.Reset();
}
```

이 참조를 놓지 않으면 UMG 쪽이 Slate 위젯을 계속 붙잡게 되어, 해제되어야 할 Slate 리소스가 남을 수 있습니다.

# 체크리스트

- 인스턴스당 한 번이면 되는 작업은 `NativeOnInitialized`에 둡니다.
- `NativeConstruct`와 `NativeDestruct`는 여러 번 호출된다고 가정하고, 외부 델리게이트는 둘을 짝으로 구독·해제합니다.
- `RemoveFromParent`는 객체 파괴가 아닙니다. 재사용하지 않을 위젯은 참조도 함께 정리합니다.
- 위젯이 `UPROPERTY` 없이 일반 포인터로만 보관되면 GC로 수거되어 댕글링 포인터가 될 수 있습니다.
- 커스텀 `UWidget`이 Slate 위젯을 멤버로 들고 있다면 `ReleaseSlateResources`에서 놓아줍니다.
- 호출 순서의 세부 사항(`PreConstruct` 시점, 디자인 타임 동작 등)은 엔진 버전마다 다를 수 있으므로, 사용하는 버전의 `UserWidget.cpp`로 확인합니다.

# 참고

- [UUserWidget | Unreal Engine Documentation](https://dev.epicgames.com/documentation/ko-kr/unreal-engine/API/Runtime/UMG/Blueprint/UserWidget)
