import type { ComponentProps, ComponentType, ReactNode } from 'react'
import { ComponentExtension, type ExtensionGuide } from '../components/ComponentExtension'
import { ApiTable, DocsLink, Example, GuideArticle, GuideTip } from './GuideUI'

// 같은 예제 파일에서 실행 컴포넌트와 복사용 원문을 함께 가져온다.
const examples = import.meta.glob<ComponentType>('../{components,antd}/examples/*/*.tsx', {
  eager: true, import: 'default',
})
const sources = import.meta.glob<string>('../{components,antd}/examples/*/*.tsx', {
  eager: true, query: '?raw', import: 'default',
})

type LessonProps = {
  title: string
  description: string
  folder: string
  extension?: ExtensionGuide
  sections: {
    id: string
    label: string
    body: ReactNode
    demos?: [file: string, title: string, explanation: string][]
  }[]
  rows: ComponentProps<typeof ApiTable>['rows']
  tip: string
  links: [label: string, url: string][]
}

export function Lesson({ title, description, folder, sections, rows, tip, links, extension }: LessonProps) {
  const contents = extension ? [
    { id: 'basic', label: 'Basic · 기본 사용' },
    { id: 'styling', label: 'Styling · 디자인 변경' },
    { id: 'custom', label: 'Custom · 기능 확장' },
    { id: 'api', label: '기본 Props 및 Events' },
    { id: 'docs', label: '참고 자료' },
  ] : [...sections, { id: 'api', label: 'Props 및 Events' }, { id: 'docs', label: '참고 자료' }]

  function demo(file: string) {
    const path = '../' + folder + '/' + file + '.tsx'
    return { Demo: examples[path], code: sources[path] }
  }

  const Heading = extension ? 'h3' : 'h2'
  const lessons = sections.map(({ id, label, body, demos }) => (
    <section key={id} id={id} className="lesson">
      <Heading>{label}</Heading>
      {body}
      {demos?.map(([file, name, explanation]) => {
        const { Demo, code } = demo(file)
        return (
          <Example key={file} heading={extension ? 'h4' : 'h3'} title={name} code={code} description={explanation}>
            <Demo />
          </Example>
        )
      })}
    </section>
  ))

  return (
    <GuideArticle title={title} description={description} contents={contents}>
      {extension ? (
        <section id="basic" className="lesson">
          <h2>Basic · Ant Design 기본 사용</h2>
          <p>
            <code className="basic-import">{`import { ${title === 'Textarea' ? 'Input' : title} } from 'antd'`}</code>
            {title === 'Textarea' && <> 후 <code>Input.TextArea</code>를 사용합니다.</>}
          </p>
          <p>기본 기능과 화면별 이벤트 처리는 원본 컴포넌트로 구현합니다. 여러 화면이 같은 업무 규칙을 공유할 때 Custom 예제를 참고하세요.</p>
          <nav className="contents" aria-label="기본 사용 세부 목차">
            {sections.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}
          </nav>
          {lessons}
        </section>
      ) : lessons}
      {extension && <ComponentExtension title={title} guide={extension}
        styling={demo('Styling')} custom={demo('Custom')} />}
      <section id="api">
        <h2>{extension && 'Ant Design 기본 '}Props 및 Events</h2>
        <ApiTable title={title + ' · 주요 속성과 콜백'} rows={rows} />
        <GuideTip>{tip}</GuideTip>
      </section>
      <section id="docs">
        <h2>참고 자료</h2>
        <div className="links">
          {links.map(([name, href]) => <DocsLink key={href} href={href}>{name}</DocsLink>)}
        </div>
      </section>
    </GuideArticle>
  )
}
