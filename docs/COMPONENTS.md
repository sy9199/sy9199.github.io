# Ant Design 컴포넌트 사용 기준

## Basic · 기본 기능

기본 Props와 이벤트만 필요하면 컴포넌트와 타입을 `antd`에서 직접 가져온다. 기존 `@/components/common/Input` 같은 단순 재내보내기 경로는 제거했다. 여러 줄 입력은 `Input.TextArea`를 쓴다.

```tsx
import { Checkbox, Input, Radio, Select, type GetProps } from 'antd'

type MemoProps = GetProps<typeof Input.TextArea>
```

| 기본 컴포넌트 | 부모가 관리하는 값 | 원본의 변경 이벤트 |
| --- | --- | --- |
| [Input](http://localhost:5173/guide/components/input#basic) | `value` 문자열 | `InputProps['onChange']`에서 `event.target.value` |
| [Select](http://localhost:5173/guide/components/select#basic) | 단일 코드 또는 배열 | `SelectProps<T>['onChange']`의 첫 인자. 단일 선택을 지우면 `undefined` |
| [Input.TextArea](http://localhost:5173/guide/components/textarea#basic) | 개행을 포함한 문자열 | `MemoProps['onChange']`의 대상은 HTMLTextAreaElement |
| [Radio.Group](http://localhost:5173/guide/components/radio#basic) | 한 개의 선택 코드 | `RadioChangeEvent.target.value`를 허용하는 코드와 대조 |
| [Checkbox](http://localhost:5173/guide/components/checkbox#basic) | 단일 항목은 `checked`, 그룹은 `value` 배열 | `CheckboxChangeEvent.target.checked` 또는 그룹의 값 배열 |

초기값만 줄 때는 `defaultValue` 또는 `defaultChecked`를 사용한다. 제어 방식에서는 부모 또는 폼 한 곳에서 값을 유지한다. Ant Design Form의 단일 Checkbox는 `valuePropName="checked"`를 지정한다. React Hook Form은 Controller로 값, 이벤트와 ref를 연결한다.

## Styling · 디자인 변경

1. 공통 디자인은 `ConfigProvider`의 `theme.token`과 `theme.components`에서 관리한다. 특정 화면에서만 변경할 때는 하위 ConfigProvider를 사용한다.
2. [스타일 가이드](STYLE_GUIDE.md)의 공통 클래스로 배치한다. `form-field` 안의 Select, InputNumber와 날짜 입력 폭은 `antd.css`에서 보정한다.
3. 개별 요소는 `classNames`로 CSS Module을 연결하거나 `styles`로 해당 슬롯만 조정한다. [Select 팝업](http://localhost:5173/guide/components/select#styling)처럼 팝업 자체에 클래스를 연결하면 body 아래에 렌더링돼도 적용된다. 디자인 변경을 위한 래퍼는 만들지 않는다.

## Custom · 업무 규칙 확장

한 화면에서만 쓰는 변환은 해당 화면에서 처리한다. 여러 화면에서 같은 데이터 처리나 선택 규칙이 필요할 때 아래 예제를 사용한다. 예제에 사용한 코드와 한도는 샘플이다.

| 구현 파일 | 추가 규칙 | 부모의 역할 |
| --- | --- | --- |
| [FormattedInput.tsx](../src/components/common/Input/FormattedInput.tsx) | 010 휴대전화와 사번의 숫자 원문을 분리한다. WonInput은 원 단위 금액에 쉼표와 예산 상한을 적용한다. | [입력 예제](http://localhost:5173/guide/components/input#custom)처럼 숫자 문자열은 `onValueChange`, 원화는 `onChange`로 받는다. |
| [CodeSelect.tsx](../src/components/common/Select/CodeSelect.tsx) | 그룹과 활성 상태로 공통 코드를 걸러 단일 선택 옵션으로 변환한다. | [코드 예제](http://localhost:5173/guide/components/select#custom)처럼 `onCodeChange`에서 원본 레코드를 받고 그룹 변경 시 이전 값을 정리한다. |
| [LimitedTextarea.tsx](../src/components/common/Textarea/LimitedTextarea.tsx) | 내장 count로 결합 문자를 세고 한도를 적용한다. Intl.Segmenter가 없으면 코드 포인트 단위로 센다. | [메모 예제](http://localhost:5173/guide/components/textarea#custom)처럼 양의 정수 `limit`과 `description`을 전달한다. 외부에서 불러온 값은 따로 검증한다. |
| [DeliveryRadio.tsx](../src/components/common/Radio/DeliveryRadio.tsx) | 마감 여부와 최소 금액으로 선택을 제한하고 이유를 표시한다. | [배송 예제](http://localhost:5173/guide/components/radio#custom)처럼 주문 금액 변경 시 `deliveryRestriction`으로 선택을 다시 확인한다. |
| [ConsentCheckbox.tsx](../src/components/common/Checkbox/ConsentCheckbox.tsx) | `canAgree`로 선택을 제한하고 `description`을 입력과 연결한다. | [동의 예제](http://localhost:5173/guide/components/checkbox#custom)처럼 별표는 `requiredMark`로 표시하고 실제 동의 여부는 제출할 때 검사한다. |

```tsx
import { ConsentCheckbox } from '@/components/common/Checkbox/ConsentCheckbox'
```

원본 Props는 `interface extends`로 상속한다. 충돌하는 속성만 `Omit`으로 빼고 변경 이유를 가이드에 적는다. 추가한 속성은 구조 분해해 DOM으로 흘러가지 않게 한다. 나머지 Props와 ref는 원본에 전달하고, 기존 이벤트를 감쌀 때 원래 콜백도 호출한다.

## 커스텀 SVG 아이콘

[Icon 가이드](http://localhost:5173/guide/components/icon)에서 샘플과 소스를 확인한다. 기본 크기는 16px이다. 선과 면은 `currentColor`를 사용하므로 부모 또는 아이콘의 CSS `color`를 변경한다. 아이콘만 있는 버튼은 버튼에 동작을 설명하는 이름을 제공한다.

```tsx
import { Button } from 'antd'
import { Icon } from '@/components/common/Icon/Icon'

<Button icon={<Icon name="search" />}>조회</Button>
<Button aria-label="회원 목록 탭 닫기" icon={<Icon name="close" size={14} />} />
```

[스프라이트](../src/components/common/Icon/sprite.svg)에 고유한 id와 viewBox가 있는 symbol을 추가하고 [Icon.tsx](../src/components/common/Icon/Icon.tsx)의 `iconNames`에도 같은 이름을 등록한다. Vite가 `?no-inline`으로 별도 SVG 파일을 출력하므로 배포 시 앱과 같은 출처에서 제공한다.

## 가이드 수정

- `src/guide/components/*Guide.tsx`의 `sections`와 `rows`는 기본 사용법과 원본 API다. `extension`에는 추가한 기능, 상속 범위, 부모가 할 일과 변경된 Props를 기록한다.
- 해당 예제 폴더의 `Styling.tsx`와 `Styling.module.css`에는 디자인 변경을, `Custom.tsx`에는 실제 확장 컴포넌트를 가져오는 부모 예제를 둔다.
- 실행 화면과 복사 버튼은 같은 파일을 사용한다. Custom은 `src/components/common/{컴포넌트명}/` 아래의 TSX와 CSS Module도 함께 표시한다.
- 새 주제는 `src/guide/components/topics.ts`에 등록한다. 기본 입력, 키보드, 초기화, 오류 안내, 비활성 상태 및 복사한 소스가 실행 파일과 일치하는지 확인한다.
