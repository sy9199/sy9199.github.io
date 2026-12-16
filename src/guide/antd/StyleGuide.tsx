import { Link } from 'react-router-dom'
import { Lesson } from '../shared/Lesson'

export function StyleGuide() {
  return (
    <Lesson title="Custom Style" folder="antd/examples/Style"
      description="컴포넌트 내부 요소와 팝업을 꾸미는 방법, 공통 CSS만으로 업무 화면을 구성하는 방법을 살펴봅니다."
      sections={[
        {
          id: 'usage', label: 'Semantic DOM',
          body: <p>className은 루트에 적용할 재사용 규칙, style은 계산한 개별 값에 적합합니다. 내부 요소는 각 문서의 Semantic DOM에서 이름을 확인한 뒤 classNames와 styles로 선택합니다. Input의 input, suffix와 Select의 popup.root처럼 지원 키가 다릅니다.</p>,
          demos: [['Semantic', '수량 정렬과 주문 상태 팝업', '입력 숫자 정렬과 단위를 확인하고 목록을 열어 팝업 테두리를 비교하세요. 예제의 style 태그는 실습용입니다. 업무 화면에만 필요한 규칙은 CSS Module에 작성하세요.']],
        },
        {
          id: 'practice', label: '우선순위와 충돌 방지',
          body: <p>공통값은 토큰부터 검토합니다. 개발자 도구에서 실제 대상, 중요도, 레이어, 선택자 구체성, 선언 순서를 확인하세요. 팝업은 기본적으로 body 쪽에 렌더링되므로 부모 아래 선택자가 닿지 않을 수 있습니다. 팝업 자체에 고유 클래스를 부여합니다.</p>,
        },
        {
          id: 'dashboard', label: '업무 화면 공통 CSS',
          body: <>
            <p>아래 예제는 main.tsx에서 불러온 common.css를 사용합니다. 새 페이지에 코드를 복사한 뒤 제목 단계와 데이터만 화면에 맞게 바꿔 보세요. 가이드 안에서는 h4를 쓰고 독립 화면에서는 <code>{'level={1}'}</code>로 h1을 만듭니다.</p>
            <ul>
              <li><code>content-area</code> 안에 제목, 검색 폼, 표 상단 도구와 표를 순서대로 놓습니다.</li>
              <li><Link to="/">평가 및 관리</Link>처럼 업무 화면에서 표 본문만 스크롤하려면 루트에 <code>list-page</code>를 추가하고 Table에 <code>fill-table</code>과 <code>{"scroll={{ x: 960, y: '100%' }}"}</code>를 지정합니다. x는 열 구성에 맞춰 조절하세요. 가이드 안에서는 예제의 자연 높이를 유지합니다.</li>
              <li><code>page-heading</code> 안에 <code>page-title</code>과 필요한 버튼을 놓습니다. 보조 설명은 <code>page-description</code>을 사용합니다.</li>
              <li><code>search-area</code>의 각 조건을 <code>form-field</code>로 감싸고 <code>field-label</code>의 htmlFor와 입력 id를 연결합니다.</li>
              <li><code>table-toolbar</code>에는 건수와 <code>button-group</code>을 넣습니다. 검색 폼과 표 상단에서는 버튼 묶음이 오른쪽에 놓입니다.</li>
              <li>독립된 <code>button-group</code>은 왼쪽 정렬입니다. 가운데는 <code>buttons-center</code>, 오른쪽은 <code>buttons-end</code>를 함께 지정합니다.</li>
              <li>등록 폼은 <code>form-grid</code>와 전체 폭 행인 <code>form-wide</code>를 조합합니다. 650px 이하에서는 한 열로 바뀝니다.</li>
            </ul>
            <p>
              <Link to="/members/manage">회원 관리</Link>에서 기본 Table의 상태 필터와 검색 폼을 붙인 표를 비교하세요.
              <code> rowSelection.type</code>을 checkbox 또는 radio로 설정하면 왼쪽에 선택 열이 생깁니다.
              <code> rowKey</code>에는 정렬 후에도 변하지 않는 고유 값을 사용합니다. 머리글 체크박스는 현재 페이지에 적용됩니다.
              별도 패키지가 필요한 ProTable은 세 번째 탭에 복사용 코드로 제공합니다.
            </p>
          </>,
          demos: [['Dashboard', '작업 조회와 정렬', '작업 이름에 급여를 입력하고 조회하세요. 이름순 정렬과 초기화를 실행한 뒤 화면 폭을 줄여 검색 조건과 버튼의 줄바꿈을 확인하세요.']],
        },
      ]}
      rows={[
        { name: 'className', type: 'string', description: '루트 클래스' },
        { name: 'style', type: 'CSSProperties', description: '루트 스타일' },
        { name: 'classNames', type: '슬롯별 클래스 또는 함수', description: '구조별 CSS 연결' },
        { name: 'styles', type: '슬롯별 스타일 또는 함수', description: '구조별 스타일 지정' },
        { name: 'placement', type: 'SelectProps["placement"]', description: '팝업의 선호 위치' },
      ]}
      tip="Input의 bordered 대신 variant를, Select의 dropdownStyle과 popupClassName 대신 styles.popup.root와 classNames.popup.root를 사용하세요. 내부 해시 클래스와 !important에 의존하지 마세요."
      links={[
        ['Input 구조', 'https://ant.design/components/input/'],
        ['Select 구조', 'https://ant.design/components/select/'],
        ['Table 행 선택과 필터', 'https://ant.design/components/table/'],
        ['ProTable 검색 폼과 툴바', 'https://procomponents.ant.design/en-US/components/table/'],
        ['스타일 호환성', 'https://ant.design/docs/react/compatible-style/'],
      ]}
    />
  )
}
