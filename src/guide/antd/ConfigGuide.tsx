import themeSource from '@/theme/antdTheme.ts?raw'
import { CodeBlock } from '../shared/GuideUI'
import { Lesson } from '../shared/Lesson'

export function ConfigGuide() {
  return (
    <Lesson title="ConfigProvider" folder="antd/examples/Config"
      description="ConfigProvider로 언어와 크기, 입력 스타일의 공통 기준을 정하고 필요한 범위만 재설정합니다."
      sections={[
        {
          id: 'usage', label: '전역과 하위 영역',
          body: <>
            <p>업무 화면과 가이드는 <code>src/theme/antdTheme.ts</code>의 공통 테마를 사용합니다.
              <code> src/main.tsx</code>에서 라우터를 <code>{'<ConfigProvider locale={koKR} theme={antdTheme}>'}</code>로 한 번 감쌉니다.</p>
            <div className="example">
              <details>
                <summary>프로젝트 공통 테마 · antdTheme.ts</summary>
                <CodeBlock language="TypeScript" code={themeSource} />
              </details>
            </div>
            <p>한 화면의 배치나 너비는 CSS Modules와 <code>cx()</code>로 조정합니다.
              급여 등록 폼처럼 여러 입력란에 다른 높이를 적용할 때는 해당 영역에만 하위 ConfigProvider를 둡니다.
              일반 HTML 요소에는 componentSize가 적용되지 않습니다.</p>
          </>,
          demos: [['Locale', '언어와 크기 전환', '페이지 이동 안내의 언어를 바꾸세요. 같은 영역 안에서도 개별 size가 componentSize보다 먼저 적용됩니다.']],
        },
        {
          id: 'practice', label: '적용 범위와 예외',
          body: <p>locale은 Ant Design의 기본 문구를 번역합니다. 업무 문구와 Day.js의 직접 포맷은 별도 관리합니다. 날짜 컴포넌트를 사용할 때는 해당 Day.js 언어 모듈도 로드하세요. 설정은 React 트리를 따르므로 별도 루트에서 생성되는 정적 메시지에는 전달되지 않을 수 있습니다.</p>,
        },
      ]}
      rows={[
        { name: 'locale', type: 'Locale', defaultValue: 'en_US', description: '내장 문구' },
        { name: 'componentSize', type: 'small | medium | large', description: '크기를 지원하는 자식에 전달' },
        { name: 'componentDisabled', type: 'boolean', description: '지원하는 폼 컨트롤을 잠금' },
        { name: 'input', type: 'InputConfig', description: '입력의 variant, allowClear 등을 설정' },
        { name: 'theme', type: 'ThemeConfig', description: '공통 토큰과 알고리즘' },
      ]}
      tip="지역화한 피드백이 필요하면 ConfigProvider 아래에 App을 두고 자식에서 App.useApp()을 사용하세요."
      links={[
        ['ConfigProvider', 'https://ant.design/components/config-provider/'],
        ['App', 'https://ant.design/components/app/'],
      ]}
    />
  )
}
