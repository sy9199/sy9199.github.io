import { CodeBlock } from '../shared/GuideUI'

const cases = [
  {
    title: 'Type is not assignable to type',
    reason: '폼에서 읽은 문자열을 숫자 변수에 할당했습니다. 숫자를 받는 경계에서 형식과 범위를 확인한 후 변환하세요.',
    before: `function quantity(raw: string) {
  const count: number = raw
  return count
}`,
    after: `function quantity(raw: string) {
  if (!/^\\d+$/.test(raw)) return null
  const count = Number(raw)
  return Number.isSafeInteger(count) ? count : null
}`,
  },
  {
    title: 'Property does not exist on type',
    reason: 'title만 존재하는 객체에서 name을 읽었습니다. 실제 응답과 필드 이름을 먼저 대조합니다.',
    before: "const task = { title: '작업' }\nconsole.log(task.name)",
    after: "const task = { title: '작업' }\nconsole.log(task.title)",
  },
  {
    title: 'Object is possibly null',
    reason: '요소가 없을 수 있습니다. 포커스가 선택 동작이면 선택적 연결을 쓰고, 필수 요소라면 누락을 처리한 뒤 진행하세요.',
    before: "document.getElementById('title').focus()",
    after: "document.getElementById('title')?.focus()",
  },
  {
    title: 'Object is possibly undefined',
    reason: 'find의 결과가 없을 수 있습니다. 미검색 상태에 적합한 대체 문구를 정합니다.',
    before: 'const ids = [1, 2]\nconst id = ids.find(n => n > 2)\nconsole.log(id.toFixed())',
    after: "const ids = [1, 2]\nconst id = ids.find(n => n > 2)\nconsole.log(id?.toFixed() ?? '없음')",
  },
  {
    title: 'Argument of type',
    reason: '함수의 인자 타입과 호출 시 전달한 값이 다릅니다. 여기서는 코드가 문자열이므로 문자열을 전달합니다.',
    before: "const lookup = (id: string) => id.trim()\nlookup(12)",
    after: "const lookup = (id: string) => id.trim()\nlookup('12')",
  },
  {
    title: 'Parameter implicitly has an any type',
    reason: '독립 함수의 인자에 추론 근거가 없습니다. 매개변수만 선언해도 반환 타입은 추론됩니다.',
    before: 'const total = amount => amount * 2',
    after: 'const total = (amount: number) => amount * 2',
  },
  {
    title: '이벤트 타입 불일치',
    reason: 'textarea 전용 핸들러를 input에 넘겼습니다. JSX가 기대하는 요소 타입으로 바꿉니다.',
    before: `import type { ChangeEvent } from 'react'
const read = (e: ChangeEvent<HTMLTextAreaElement>) =>
  console.log(e.target.value)
const view = <input onChange={read} />`,
    after: `import type { ChangeEvent } from 'react'
const read = (e: ChangeEvent<HTMLInputElement>) =>
  console.log(e.target.value)
const view = <input onChange={read} />`,
  },
  {
    title: '컴포넌트 Props 타입 불일치',
    reason: '따옴표로 감싼 false는 문자열입니다. JSX 표현식으로 실제 boolean을 전달합니다.',
    before: 'const view = <button disabled="false">저장</button>',
    after: 'const view = <button disabled={false}>저장</button>',
  },
  {
    title: 'Generic 타입 오류',
    reason: 'T에 id가 있다는 보장이 없습니다. 실제로 읽는 속성만 extends로 요구하면 나머지 필드는 호출부에서 추론됩니다.',
    before: 'function key<T>(item: T) {\n  return item.id\n}',
    after: 'function key<T extends { id: number }>(item: T) {\n  return item.id\n}',
  },
]

export function Errors() {
  return (
    <section id="solutions" className="lesson">
      <h2>오류별 원인과 해결</h2>
      {cases.map(item => (
        <section key={item.title} className="diagnosis">
          <h3>{item.title}</h3>
          <p>{item.reason}</p>
          <div className="compare">
            <CodeBlock code={item.before} language="수정 전 · 오류" />
            <CodeBlock code={item.after} language="수정 후" />
          </div>
        </section>
      ))}
    </section>
  )
}
