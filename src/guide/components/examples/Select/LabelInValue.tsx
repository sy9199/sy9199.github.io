import { useState, type ReactNode } from 'react'
import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

type SelectedTeam = { value: string, label: ReactNode }

export default function LabelInValue() {
  const [team, setTeam] = useState<SelectedTeam>()

  return (
    <>
      <Select<SelectedTeam> aria-label="팀과 코드" labelInValue options={options} value={team} onChange={setTeam} />
      <output>{team?.label} {team?.value}</output>
    </>
  )
}
