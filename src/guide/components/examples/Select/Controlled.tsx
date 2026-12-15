import { useState } from 'react'
import { Button, Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Controlled() {
  const [team, setTeam] = useState<string | undefined>('dev')

  return (
    <>
      <Select<string | undefined> aria-label="담당 변경" allowClear
        value={team} options={options} onChange={setTeam} />
      <output>현재 값 {team ?? '미배정'}</output>
      <Button onClick={() => setTeam('dev')}>기본 팀으로 복원</Button>
    </>
  )
}
