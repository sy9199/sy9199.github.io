import { useState } from 'react'
import { Select, Switch } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Dynamic() {
  const [all, setAll] = useState(false)

  return (
    <>
      <Switch aria-label="전 부서 보기" checked={all} onChange={setAll} checkedChildren="전 부서" unCheckedChildren="제품본부" />
      <Select key={String(all)} aria-label="소속 팀" options={all ? options : options.slice(0, 2)} />
    </>
  )
}
