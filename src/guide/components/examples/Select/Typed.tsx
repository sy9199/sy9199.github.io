import { useState } from 'react'
import { Select, type SelectProps } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

type Team = (typeof options)[number]

export default function Typed() {
  const [code, setCode] = useState('')
  const change: SelectProps<string, Team>['onChange'] = value => setCode(value)

  return (
    <>
      <Select<string, Team> aria-label="타입 지정" options={options} onChange={change} />
      <output>저장할 코드 {code}</output>
    </>
  )
}
