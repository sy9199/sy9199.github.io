import layoutSource from '../layouts/GuideLayout.tsx?raw'
import { CodeBlock } from '../shared/GuideUI'
import { Lesson } from '../shared/Lesson'

export function OverviewGuide() {
  return (
    <Lesson title="Overview" folder="antd/examples/Overview"
      description="React 컴포넌트를 조합해 검토 상태와 실행 가능한 동작을 함께 표시합니다."
      sections={[
        {
          id: 'usage', label: '컴포넌트 가져오기',
          body: <p>antd에서 Button, Space, Tag를, @ant-design/icons에서 필요한 아이콘을 이름으로 가져옵니다. 상위 ConfigProvider가 테마와 언어를 전달합니다. 기본 입력과 선택 컴포넌트도 antd에서 직접 가져옵니다. 여러 화면에서 같은 업무 규칙이 필요할 때만 별도 컴포넌트를 만듭니다. Components 메뉴에서 Basic, Styling, Custom 예제를 비교하세요.</p>,
          demos: [['Actions', '상태와 아이콘', '완료 후 취소 버튼이 활성화됩니다. 아이콘만 있는 버튼은 aria-label로 이름을 지정했습니다.']],
        },
        {
          id: 'practice', label: '상태를 두는 위치',
          body: <p>완료 여부는 useState 하나로 보관합니다. 태그 색상과 버튼의 disabled는 이 값에서 계산합니다. 네트워크 요청을 연결할 때는 처리 중인 버튼의 loading도 관리하세요. className과 style은 많은 컴포넌트가 지원하지만 size, status, disabled 등은 컴포넌트별 타입을 확인하세요.</p>,
        },
        {
          id: 'drawer', label: '메뉴와 포커스',
          body: <><p>가이드 화면을 1050px 이하로 줄여 메뉴를 열어 보세요. Drawer를 Esc로 닫으면 열기 버튼으로 돌아갑니다. 링크로 이동할 때는 focusable.focusTriggerAfterClose를 끄고 afterOpenChange에서 새 본문에 포커스를 둡니다.</p>
            <details>
              <summary>이 프로젝트의 GuideLayout.tsx 보기</summary>
              <CodeBlock code={layoutSource} />
            </details></>,
        },
      ]}
      rows={[
        { name: 'Button.type', type: 'ButtonProps["type"]', defaultValue: 'default', description: '주요 동작을 primary로 강조' },
        { name: 'icon', type: 'ReactNode', description: '아이콘 슬롯' },
        { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '조작 차단' },
        { name: 'loading', type: 'boolean | 설정 객체', defaultValue: 'false', description: '처리 중 표시' },
        { name: 'onClick', type: 'ButtonProps["onClick"]', description: '버튼 실행' },
      ]}
      tip="Button.Group과 iconPosition은 deprecated입니다. Space.Compact와 iconPlacement를 사용합니다. 크기의 middle도 medium으로 전환하세요."
      links={[
        ['컴포넌트 목록', 'https://ant.design/components/overview/'],
        ['아이콘', 'https://ant.design/components/icon/'],
        ['버튼', 'https://ant.design/components/button/'],
        ['Drawer', 'https://ant.design/components/drawer/'],
      ]}
    />
  )
}
