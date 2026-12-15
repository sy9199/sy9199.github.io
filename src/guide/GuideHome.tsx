import { ArrowRightOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { groups } from './catalog'
import { Counter } from './Counter'
import code from './Counter.tsx?raw'
import { ApiTable, DocsLink, Example, GuideArticle, GuideTip } from './shared/GuideUI'

const contents = [
  { id: 'guides', label: '가이드 둘러보기' },
  { id: 'example', label: '예제 실행' },
  { id: 'api', label: 'Props 및 Events' },
  { id: 'references', label: '공식 문서' },
]

export function GuideHome() {
  return (
    <GuideArticle title="개발 가이드" description="React 프로젝트의 UI 구성과 타입 설계를 실행 예제로 익혀 보세요." contents={contents}>
      <section id="guides">
        <h2>가이드 둘러보기</h2>
        <div className="cards">
          {groups.map(({ path, title, Icon, description, topics }) => (
            <Link key={path} className={path} to={path + '/' + topics[0].path}>
              <span className="symbol"><Icon /></span>
              <ArrowRightOutlined />
              <h3>{title}</h3>
              <p>{description}</p>
              <small>{topics.length}개 항목</small>
            </Link>
          ))}
        </div>
      </section>
      <section id="example">
        <h2>예제 실행</h2>
        <Example title="버튼 클릭 횟수 세기" code={code}><Counter /></Example>
        <GuideTip>클릭 횟수가 0이면 초기화 버튼이 비활성화됩니다. 코드를 복사해 TSX 파일에 붙여 넣고 Counter를 렌더링해 보세요.</GuideTip>
      </section>
      <section id="api">
        <h2>Props 및 Events</h2>
        <ApiTable title="Button · 예제에서 사용한 속성과 이벤트" rows={[
          { name: 'type', type: 'ButtonProps["type"]', defaultValue: 'default', description: 'primary로 주요 동작을 강조합니다.' },
          { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '초기화 가능 여부를 제어합니다.' },
          { name: 'onClick', type: 'ButtonProps["onClick"]', description: '클릭하면 횟수를 늘리거나 초기화합니다.' },
        ]} />
      </section>
      <section id="references">
        <h2>공식 문서</h2>
        <div className="links">
          <DocsLink href="https://ant.design/components/button/">Ant Design Button</DocsLink>
          <DocsLink href="https://ko.react.dev/reference/react/useState">React useState</DocsLink>
          <DocsLink href="https://www.typescriptlang.org/ko/docs/handbook/intro.html">TypeScript 핸드북</DocsLink>
        </div>
      </section>
    </GuideArticle>
  )
}
