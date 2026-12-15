import type { ComponentType } from 'react'
import { CodeBlock, DocsLink, GuideArticle, GuideTip } from '../shared/GuideUI'
import { Errors } from './Errors'

const examples = import.meta.glob<ComponentType>('./examples/*.tsx', { eager: true, import: 'default' })
const sources = import.meta.glob<string>('./examples/*.{tsx,jsx}', { eager: true, import: 'default', query: '?raw' })

export type TypeTopic = {
  path: string
  title: string
  file: string
  description: string
  points: [concept: string, reason: string][]
  practice: string
  links: [name: string, href: string][]
}

export function TypeLesson({ title, file, description, points, practice, links }: TypeTopic) {
  const path = './examples/' + file
  const Demo = examples[path + '.tsx']
  const js = sources[path + '.jsx']
  const ts = sources[path + '.tsx']
  const showErrors = file === 'Errors'

  return (
    <GuideArticle title={title} description={description} contents={[
      { id: 'practice', label: '실행 예제' },
      { id: 'compare', label: 'JS와 TS 비교' },
      { id: 'concepts', label: '타입 선택 기준' },
      ...(showErrors ? [{ id: 'solutions', label: '오류 9가지' }] : []),
      { id: 'docs', label: '공식 문서' },
    ]}>
      <section id="practice" className="lesson">
        <h2>실행 예제</h2>
        <p>{practice}</p>
        <div className="preview"><Demo /></div>
      </section>
      <section id="compare">
        <h2>JavaScript와 TypeScript 비교</h2>
        <GuideTip>TypeScript에서 추가하거나 수정한 줄은 왼쪽 선과 배경색으로 표시했습니다.</GuideTip>
        <div className="compare">
          <CodeBlock language="JavaScript · JSX" code={js} />
          <CodeBlock language="TypeScript · TSX" code={ts} compareWith={js} />
        </div>
      </section>
      <section id="concepts">
        <h2>타입 선택 기준</h2>
        <dl className="concepts">
          {points.map(([term, reason]) => (
            <div key={term}><dt>{term}</dt><dd>{reason}</dd></div>
          ))}
        </dl>
      </section>
      {showErrors && <Errors />}
      <section id="docs">
        <h2>공식 문서</h2>
        <div className="links">
          {links.map(([name, href]) => <DocsLink key={href} href={href}>{name}</DocsLink>)}
        </div>
      </section>
    </GuideArticle>
  )
}
