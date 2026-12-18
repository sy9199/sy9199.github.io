# 업무 화면 스타일 가이드

새 목록 화면을 만들 때 [작업 조회 실행 예제](http://localhost:5173/guide/antd/custom-style#dashboard)의 **소스 코드**를 펼쳐 복사한다. [실행 파일](../src/guide/antd/examples/Style/Dashboard.tsx)과 복사하는 코드는 같다. 독립 페이지에서는 제목을 `level={1}`로 바꾸고 업무에 맞게 검색 조건과 표 데이터를 교체한다. 공통 CSS는 이미 로드되므로 페이지에서 다시 불러올 필요가 없다.

## 파일 선택

[main.tsx](../src/main.tsx)에서 아래 순서로 한 번씩 불러온다.

| 파일 | 담당 범위 |
| --- | --- |
| [reset.css](../src/styles/reset.css) | Ant Design의 기본 초기화를 불러온다. 브라우저 기본값을 보정하는 규칙만 둔다. |
| [variables.css](../src/styles/variables.css) | 공통 색상, 글꼴, 굵기, 간격, 모서리와 화면 폭을 정의한다. 기본 글자 크기 16px에서 `--space-1`은 4px, `--space-4`는 16px이다. |
| [global.css](../src/styles/global.css) | 문서 전체의 기본 글꼴, 배경과 최소 크기를 설정한다. |
| [layout.css](../src/styles/layout.css) | 공통 Header와 LNB, 본문 폭과 바깥 여백을 관리한다. |
| [common.css](../src/styles/common.css) | 페이지 안의 제목, 검색, 입력 폼, 표 상단과 버튼 정렬을 담당한다. |
| [antd.css](../src/styles/antd.css) | 토큰으로 표현하기 어려운 공통 배치만 보정한다. 입력 영역의 Select 폭과 모달 버튼의 중복 여백이 해당한다. |

## 업무 레이아웃과 페이지 등록

[MainLayout](../src/components/layout/MainLayout.tsx)이 Header, Sidebar, WorkspaceTabs와 본문 `main.page-content`를 제공한다. 전체 폭을 사용하고 높이는 `100dvh`, 최소 높이는 800px이다. 768px 미만에서는 헤더의 메뉴 버튼으로 Drawer를 연다. 탭 위치를 하단으로 옮길 때는 `workspace-body` 안에서 `WorkspaceTabs`를 `main` 뒤에 배치한다. [개발 가이드](../src/guide/layouts/GuideLayout.tsx)는 별도 레이아웃을 유지한다.

1. [업무 메뉴](../src/routes/workspace.ts)의 `menu`에 1뎁스, 그 안의 `children`에 2뎁스를 등록한다. 두 단계 모두 링크와 아코디언을 섞을 수 있다. 링크는 `path`, `label`, `Component`를 지정하고, 아코디언은 `id`, `label`, `children`을 지정한다. 아코디언은 `defaultOpen: true`로 처음부터 펼칠 수 있다. 경로와 메뉴 ID는 각각 중복되지 않게 작성한다.
2. 공통 클래스만으로 충분하면 바로 `className="list-page"`를 쓴다. 화면 전용 규칙이 필요하면 [평가 및 관리](../src/pages/evaluations/EvaluationPage.tsx)처럼 CSS Module에 작성하고 `const cx = bindClassNames(styles)`로 연결한다. `cx('list-page evaluation')`에서 전역 클래스는 그대로 유지되고 모듈의 `evaluation`만 변환된다.
3. 열린 탭 사이에서 보존할 입력값은 [useTabState](../src/components/layout/useTabState.ts)를 가져와 `const [keyword, setKeyword] = useTabState('keyword', '')`처럼 선언한다. 한 페이지에서 상태별 키와 값의 타입을 일관되게 유지한다. 활성 화면만 마운트되며 탭을 닫거나 새로고침하면 해당 입력값은 사라진다. 비밀번호 등 민감한 값은 보관하지 않는다.

## 공통 클래스 조합

| 클래스 | 사용 방법 |
| --- | --- |
| `content-area` | 제목, 검색 폼, 표 상단, 표 등을 한 열에 배치하고 세로 간격을 준다. |
| `list-page` + `fill-table` | 목록 루트에 `list-page`, Ant Design Table에 `fill-table`과 `scroll={{ x: 960, y: '100%' }}`를 적용한다. 표 본문이 남은 높이를 사용하며 열 너비에 맞춰 x를 조정한다. |
| `list-tabs` | [회원 관리](../src/pages/members/MemberManagementPage.tsx)처럼 목록을 감싸는 Ant Design Tabs에 적용해 활성 패널 안의 표까지 높이를 전달한다. |
| `page-heading` + `page-title` | 제목과 우측 작업 버튼을 한 줄에 둔다. 폭이 부족하면 줄을 바꾼다. 제목만 사용할 때는 `page-title`을 단독으로 사용해 Typography의 기본 크기를 유지할 수도 있다. |
| `page-description` | 제목 아래 설명 또는 표 아래 안내 문구에 쓴다. 자체 여백이 있어 `content-area`에서는 관련 요소와 한 묶음으로 넣는다. |
| `search-area` | 검색 form에 적용한다. 각 조건과 버튼 묶음을 바로 아래에 놓으면 공간에 따라 줄바꿈된다. |
| `form-field` + `field-label` | 조건 한 개를 감싸고 label의 htmlFor와 입력의 id를 일치시킨다. |
| `form-panel` | 독립 입력 카드에 위아래 여백을 준다. [작업 목록](../src/pages/TaskPage.tsx)처럼 카드가 제목과 표 사이에 있을 때 쓴다. |
| `form-row` | 같은 줄의 `form-field`가 남은 폭을 채우고 버튼은 입력란 상단에 정렬된다. |
| `form-grid` + `form-wide` | 등록 폼을 두 열로 배치한다. 넓은 필드는 직접 자식에 `form-wide`를 더한다. 650px 이하에서는 한 열이다. |
| `table-toolbar` | 왼쪽에 건수, 오른쪽에 `button-group`을 놓는다. 버튼만 있어도 오른쪽에 배치된다. |
| `button-group` | 기본 왼쪽 정렬이다. 묶음 내부 정렬은 `buttons-center` 또는 `buttons-end`를 추가한다. 검색 폼과 표 상단의 직접 자식이면 묶음 자체가 오른쪽으로 이동한다. |

### 목록 화면

아래는 검색어를 제출하고 결과 건수를 표시하는 최소 구성이다. Enter로도 조회할 수 있도록 검색은 form의 onSubmit에서 처리한다. 열이 많은 표는 Ant Design Table의 scroll.x를 설정해 표 안에서만 가로로 스크롤하도록 한다.

```tsx
import { useState } from 'react'
import { Button, Input, Table, Typography } from 'antd'

const rows = [{ id: 1, title: '급여 등록' }, { id: 2, title: '작업 목록 검토' }]

export default function TaskList() {
    const [keyword, setKeyword] = useState('')
    const [query, setQuery] = useState('')
    const results = rows.filter(row => row.title.includes(query))

    return (
        <div className="content-area list-page">
            <div className="page-heading">
                <Typography.Title level={1} className="page-title">작업 조회</Typography.Title>
            </div>
            <form className="search-area" role="search" onSubmit={event => {
                event.preventDefault()
                setQuery(keyword.trim())
            }}>
                <div className="form-field">
                    <label className="field-label" htmlFor="task-keyword">작업 이름</label>
                    <Input id="task-keyword" value={keyword}
                        onChange={event => setKeyword(event.target.value)} />
                </div>
                <div className="button-group">
                    <Button type="primary" htmlType="submit">조회</Button>
                </div>
            </form>
            <div className="table-toolbar">
                <output>총 {results.length}건</output>
                <div className="button-group">
                    <Button onClick={() => { setKeyword(''); setQuery('') }}>전체 보기</Button>
                </div>
            </div>
            <Table className="fill-table" scroll={{ x: 280, y: '100%' }}
                rowKey="id" dataSource={results} pagination={false}
                columns={[{ title: '작업 이름', dataIndex: 'title' }]} />
        </div>
    )
}
```

### 등록 화면과 버튼 정렬

[급여 등록/수정](../src/pages/benefits/BenefitForm.tsx)은 공통 폼을 사용하고 기산기간 등의 네 열 배치만 [Benefit.module.css](../src/pages/benefits/Benefit.module.css)에서 조정한다. 다음은 일반 등록 form 안에 넣을 수 있는 구조다.

```tsx
<div className="form-grid">
    <div className="form-field">
        <label className="field-label" htmlFor="name">이름</label>
        <Input id="name" name="name" required />
    </div>
    <div className="form-field">
        <label className="field-label" htmlFor="note">비고</label>
        <Input id="note" name="note" />
    </div>
    <div className="form-wide button-group buttons-end">
        <Button htmlType="reset">초기화</Button>
        <Button htmlType="submit" type="primary">저장</Button>
    </div>
</div>
```

## 공통 스타일을 확장할 때

1. 기존 클래스와 변수를 먼저 찾는다. 같은 구조가 반복되면 `common.css`의 클래스로 공유한다. 전역 클래스는 `table-toolbar`처럼 역할이 드러나는 kebab-case를 사용한다.
2. [antdTheme.ts](../src/theme/antdTheme.ts)의 `token`에 기본 색상과 크기를, `components`에 버튼과 표 등의 공통값을 둔다. [main.tsx](../src/main.tsx)의 ConfigProvider에서 한 번 적용하면 업무 화면과 가이드가 함께 사용한다. 개별 화면의 배치는 CSS Modules와 `cx()`를 우선하고, 한 영역의 토큰만 바꿀 때는 급여 폼처럼 하위 ConfigProvider로 한정한다. 전역 선택자로 모든 버튼이나 입력을 덮어쓰지 않는다.
3. 디자인만 변경할 때는 `antd`에서 직접 가져온 컴포넌트에 `classNames`와 `styles`를 적용한다. 자체 컴포넌트 내부 또는 개별 화면에만 필요한 차이가 있으면 해당 폴더에 `*.module.css`를 추가한다. 클래스는 `styles.dialogTitle`처럼 camelCase로 작성한다. [Select 스타일 예제](http://localhost:5173/guide/components/select#styling)에서 공통 입력 폭과 팝업 전용 CSS를 비교할 수 있다.
4. BEM은 강제하지 않는다. SCSS나 추가 CSS 라이브러리는 사용하지 않는다. 공통 규칙을 변경하면 실행 예제와 이 문서를 함께 검토하고 기존 화면, 좁은 화면, 키보드 이동과 포커스를 확인한다.

## 업무 버튼

Ant Design의 `Button`에 `data-button`을 지정한다. [컴포넌트 가이드](/guide/components/button)와 [마크업](/markup/button)에서 같은 예제를 볼 수 있다.

- `primary` 저장·조회, `secondary` 복사·다운로드, `neutral` 취소·초기화, `subtle` 설정·새로고침
- `success` 승인·확정, `warning` 반려·회수, `danger` 삭제, `dangerSolid` 삭제 확인, `text` 표 안의 상세보기·수정
- `size`는 small 28px, medium 32px(기본), large 40px이다. 아이콘 단독 버튼에는 `aria-label`을 지정한다.
- `disabled`와 `loading`은 Button 속성으로 제어한다. `data-preview`는 상태 비교 예제에서만 사용한다.
- 색상은 variables.css, 상태별 스타일은 antd.css에서 관리한다. 주황색과 흰색 조합은 일반 크기 글자의 명도 대비가 낮아 주의가 필요하다.
