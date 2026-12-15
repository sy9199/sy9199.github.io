import type { ComponentProps, ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ApiTable, Example, GuideTip } from '../shared/GuideUI'

// 각 페이지에서 다른 사용 규칙과 추가 속성만 지정한다.
export type ExtensionGuide = {
    name: string
    styling: string
    contract: string
    practice: string
    rows: ComponentProps<typeof ApiTable>['rows']
}

const files = import.meta.glob<string>([
    '../../components/common/*/*.tsx',
    '../../components/common/*/*.module.css',
    './examples/*/Styling.module.css',
], { eager: true, query: '?raw', import: 'default' })

export function ComponentExtension({ title, guide, styling, custom }: {
    title: string
    guide: ExtensionGuide
    styling: { Demo: ComponentType, code: string }
    custom: { Demo: ComponentType, code: string }
}) {
    const folder = '../../components/common/' + title + '/'
    const implementation = Object.keys(files)
        .filter(path => path.startsWith(folder))
        .sort((a, b) => Number(b.endsWith('.tsx')) - Number(a.endsWith('.tsx')))
        .map(path => ({ name: path.slice(folder.length), code: files[path] }))

    return (
        <>
            <section id="styling" className="lesson">
                <h2>Styling · 디자인 변경</h2>
                <p>
                    ConfigProvider의 <code>theme.token</code>은 하위 전체에 적용하는 Global Token입니다.
                    <code> theme.components</code>에서 해당 컴포넌트의 토큰만 조정합니다.
                    아래 예제는 이 범위 안에서만 기본 색상을 녹색으로 바꿉니다.
                </p>
                <p>{guide.styling}</p>
                <Example title={title + ' 스타일 적용'} code={styling.code}
                    description="공통 배치는 common.css를 사용합니다. classNames에 연결한 CSS Module과 styles의 개별 설정을 비교하세요."
                    files={[{ name: 'Styling.module.css', code: files['./examples/' + title + '/Styling.module.css'] }]}>
                    <styling.Demo />
                </Example>
                <GuideTip>
                    토큰으로 조정하기 어려운 공통 보정은 antd.css에서 대상 범위를 한정합니다.
                    <Link to="/guide/antd/custom-style#dashboard">업무 화면 공통 CSS 예제</Link>도 함께 확인하세요.
                    예제 TSX와 Styling.module.css는 같은 폴더에 둡니다. 프로젝트의 variables.css와 common.css는 main.tsx에서 불러옵니다.
                </GuideTip>
            </section>
            <section id="custom" className="lesson">
                <h2>Custom · 기능 확장</h2>
                <p>{guide.contract}</p>
                <p>
                    <code>interface extends</code>로 원본 타입을 확장하고 충돌하는 속성이 있으면 <code>Omit</code>으로 제외합니다.
                    추가 속성을 분리한 뒤 <code>{'{...props}'}</code>로 나머지 속성과 이벤트를 원본에 전달합니다.
                </p>
                <Example title={guide.name} code={custom.code} description={guide.practice} files={implementation}>
                    <custom.Demo />
                </Example>
                <p>사용 예제는 부모 화면에, 구현 파일은 <code>src/components/common/{title}/</code>에 둡니다.</p>
                <ApiTable title={guide.name + ' · 추가하거나 변경한 Props 및 Events'} rows={guide.rows} />
            </section>
        </>
    )
}
