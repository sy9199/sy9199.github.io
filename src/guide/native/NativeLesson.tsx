import type { ComponentProps, ReactNode } from 'react'
import { ApiTable, CodeBlock, DocsLink, GuideArticle, GuideTip } from '../shared/GuideUI'
import css from './examples/Native.module.css?raw'

const contents = [
    { id: 'examples', label: '실행 예제' },
    { id: 'props', label: 'Props 및 Events' },
    { id: 'access', label: '키보드와 호환성' },
    { id: 'docs', label: '참고 자료' },
]

type NativeLessonProps = {
    title: string
    description: string
    children: ReactNode
    types: ReactNode
    rows: ComponentProps<typeof ApiTable>['rows']
    notes: string[]
    links: [label: string, url: string][]
}

export function NativeLesson({ title, description, children, types, rows, notes, links }: NativeLessonProps) {
    return (
        <GuideArticle title={'Native ' + title} description={description} contents={contents}>
            <section id="examples" className="lesson">
                <h2>실행 예제</h2>
                <p>
                    TSX와 <code>Native.module.css</code>를 같은 폴더에 저장하세요.
                    <code>export default</code>로 내보낸 부모가 값을 제어합니다.
                    입력 요소만 필요하면 이름으로 내보낸 컴포넌트를 가져오세요.
                </p>
                {children}
                <div className="example">
                    <details>
                        <summary>스타일 소스 · Native.module.css</summary>
                        <CodeBlock language="Native.module.css" code={css} />
                    </details>
                </div>
            </section>
            <section id="props">
                <h2>Props 및 Events</h2>
                <p>
                    <code>ComponentPropsWithoutRef</code>로 ref를 제외한 HTML 요소의 속성 타입을 가져오고
                    <code> &amp; </code>로 예제에 필요한 속성을 추가합니다. 컴포넌트에서 직접 처리하지 않는 속성과 이벤트는
                    <code> {'{...props}'} </code>로 HTML 요소에 전달합니다.
                </p>
                <ApiTable title={title + ' · 부모와 주고받는 값과 이벤트'} rows={rows} />
                <GuideTip>{types}</GuideTip>
            </section>
            <section id="access" className="lesson">
                <h2>키보드와 호환성</h2>
                <ul>{notes.map(note => <li key={note}>{note}</li>)}</ul>
            </section>
            <section id="docs">
                <h2>참고 자료</h2>
                <div className="links">
                    {links.map(([name, url]) => <DocsLink key={url} href={url}>{name}</DocsLink>)}
                </div>
            </section>
        </GuideArticle>
    )
}
