import { CheckOutlined, CopyOutlined, BulbOutlined, ExportOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useState, type ReactNode } from 'react'

export function GuideArticle({ title, description, contents, children }: {
  title: string
  description: string
  contents: { id: string, label: string }[]
  children: ReactNode
}) {
  return (
    <article>
      <title>{title === '개발 가이드' ? title : `${title} | 개발 가이드`}</title>
      <h1>{title}</h1>
      <p>{description}</p>
      <nav className="contents" aria-label="페이지 목차">
        {contents.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}
      </nav>
      {children}
    </article>
  )
}

export function CodeBlock({ code, language = 'TSX', compareWith }: {
  code: string, language?: string, compareWith?: string
}) {
  const [message, setMessage] = useState('')
  const original = compareWith && new Set(compareWith.split('\n').map(line => line.trim()))
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setMessage('복사 완료')
    } catch {
      setMessage('코드를 직접 선택해 복사해 주세요.')
    }
  }
  return (
    <div className="source">
      <div>
        {language}
        <span role="status">{message}</span>
        <Button type="text" icon={message === '복사 완료' ? <CheckOutlined /> : <CopyOutlined />}
          onClick={copy}>복사</Button>
      </div>
      <pre tabIndex={0} aria-label={language + ' 소스 코드'}><code>{original
        ? code.trimEnd().split('\n').map((line, index) => (
          <span key={index} className={line.trim() && !original.has(line.trim()) ? 'changed' : undefined}>
            {line + '\n'}
          </span>
        ))
        : code}</code></pre>
    </div>
  )
}

export function Example({ title, code, children, description, files, heading: Heading = 'h3' }: {
  title: string, code: string, children: ReactNode, description?: string
  heading?: 'h3' | 'h4'
  files?: { name: string, code: string }[]
}) {
  return (
    <section className="example">
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
      <div className="preview">{children}</div>
      <details>
        <summary>{files ? '사용 예제 소스 · TSX' : '소스 코드'}</summary>
        <CodeBlock key={code} code={code} />
      </details>
      {files?.map(file => (
        <details key={file.name}>
          <summary>{file.name}</summary>
          <CodeBlock language={file.name} code={file.code} />
        </details>
      ))}
    </section>
  )
}

export function ApiTable({ title, rows }: {
  title: string
  rows: { name: string, type: string, defaultValue?: string, description: string }[]
}) {
  return (
    <div className="api">
      <table>
        <caption>{title}</caption>
        <thead><tr><th>이름</th><th>타입</th><th>기본값</th><th>설명</th></tr></thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th><td><code>{row.type}</code></td>
              <td>{row.defaultValue ?? '—'}</td><td>{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function GuideTip({ children }: { children: ReactNode }) {
  return <aside className="tip"><BulbOutlined /> {children}</aside>
}

export function DocsLink({ href, children }: { href: string, children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children} <ExportOutlined aria-label="새 창" /></a>
}
