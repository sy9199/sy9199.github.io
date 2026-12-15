import { Lesson } from '../shared/Lesson'

export function TokensGuide() {
  return (
    <Lesson title="Design Token" folder="antd/examples/Tokens"
      description="색상, 폰트, 여백을 토큰으로 관리하고 특정 컴포넌트의 예외를 분리합니다."
      sections={[
        {
          id: 'usage', label: 'Global Token',
          body: <p>colorPrimary와 fontSize 같은 기초값에서 알고리즘이 색상 단계와 크기 등을 계산합니다. 전역 token에 설정한 값은 해당 범위의 컴포넌트가 공유합니다. 일반 요소는 하위에서 theme.useToken()으로 읽어 적용합니다.</p>,
          demos: [['Global', '전역 크기와 색상', '스위치로 버튼, 입력 높이, 글자와 컨테이너 여백을 함께 바꿉니다.']],
        },
        {
          id: 'practice', label: 'Component Token과 우선순위',
          body: <p>theme.components.Button에 지정한 값은 버튼에만 적용됩니다. 같은 토큰은 컴포넌트 설정이 공통 설정보다 우선합니다. 한 인스턴스의 같은 요소에 직접 지정한 style은 보통 생성된 일반 CSS 규칙보다 우선합니다. 다른 내부 요소까지 덮어쓰지는 않습니다.</p>,
          demos: [['Component', '버튼만 둥글게', '입력창과 두 버튼의 모서리를 비교하세요. 마지막 버튼만 개별 스타일이 있습니다.']],
        },
      ]}
      rows={[
        { name: 'theme.token', type: 'ThemeConfig["token"]', description: '공통 토큰 재정의' },
        { name: 'colorPrimary', type: 'string', description: '기본 강조색' },
        { name: 'fontSize / controlHeight', type: 'number', description: '기준 글자와 컨트롤 크기' },
        { name: 'margin / padding', type: 'number', description: '요소 사이 / 내부 여백' },
        { name: 'theme.components', type: 'ThemeConfig["components"]', description: '컴포넌트별 설정' },
      ]}
      tip="상위에서 useToken을 호출한 뒤 자식에 Provider를 추가해도 이미 읽은 값은 바뀌지 않습니다. 토큰을 읽는 컴포넌트를 Provider 안에 두세요."
      links={[
        ['테마와 토큰', 'https://ant.design/docs/react/customize-theme/'],
        ['Button 토큰', 'https://ant.design/components/button/'],
      ]}
    />
  )
}
