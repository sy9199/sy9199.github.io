import { Lesson } from '../shared/Lesson'

export function ThemeGuide() {
  return (
    <Lesson title="Theme" folder="antd/examples/Theme"
      description="동일한 화면에 기본, 어두운 색상, 조밀한 간격을 적용하고 상위 테마와 비교합니다."
      sections={[
        {
          id: 'usage', label: '알고리즘 조합',
          body: <p>theme.defaultAlgorithm은 기본 색상, darkAlgorithm은 어두운 색상 체계를 계산합니다. compactAlgorithm을 배열 뒤에 추가해 작은 간격을 조합합니다.</p>,
          demos: [['Local', '부분 테마 미리보기', '두 스위치를 조작하면 위 패널만 변합니다. 아래 패널은 부모의 설정을 유지합니다.']],
        },
        {
          id: 'practice', label: '테마 적용 범위',
          body: <p>전체 전환은 선택 상태를 앱으로 올려 루트 ConfigProvider의 theme에 전달합니다. 기본적으로 하위 테마는 상위 설정을 상속합니다. 독립된 영역은 inherit을 false로 설정할 수 있습니다. 문서 배경처럼 직접 작성한 요소도 배경색과 글자색을 한 쌍으로 변경하세요.</p>,
        },
      ]}
      rows={[
        { name: 'algorithm', type: 'MappingAlgorithm | MappingAlgorithm[]', defaultValue: 'defaultAlgorithm', description: '토큰 계산 방법' },
        { name: 'inherit', type: 'boolean', defaultValue: 'true', description: '상위 테마 상속' },
        { name: 'components', type: 'ThemeConfig["components"]', description: '특정 컴포넌트만 조정' },
        { name: 'Switch.onChange', type: '(checked: boolean) => void', description: '선택 상태 갱신' },
      ]}
      tip="theme을 undefined와 객체 사이에서 바꾸면 하위 트리가 재마운트될 수 있습니다. 객체를 유지하고 알고리즘만 바꿔 입력값이 보존되는지 확인하세요."
      links={[
        ['테마 변경', 'https://ant.design/docs/react/customize-theme/'],
      ]}
    />
  )
}
