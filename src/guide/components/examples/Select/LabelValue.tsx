import { useState } from 'react'
import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function LabelValue() {
  const [team, setTeam] = useState('design')

  return (
    <>
      <Select<string> aria-label="팀 코드" options={options} value={team} onChange={setTeam} />
      <output>저장 코드 {team} · 화면 이름 {options.find(item => item.value === team)?.label}</output>
    </>
  )
}
