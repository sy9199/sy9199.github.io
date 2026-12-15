import { useState } from 'react'
import { Select } from 'antd'

const teams = [
  { id: 1, name: '개발', area: '서울' },
  { id: 2, name: '기획', area: '부산' },
]

type Team = (typeof teams)[number]

function read<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key]
}

function choose<T extends { id: number }>(items: T[], id: number) {
  return items.find(item => item.id === id)
}

export default function Generics() {
  const [id, setId] = useState(1)
  const team = choose(teams, id)
  return (
    <>
      <Select<number, Team> aria-label="팀" value={id} onChange={setId}
        options={teams} fieldNames={{ value: 'id', label: 'name' }} />
      <output>{team && read(team, 'area')}</output>
    </>
  )
}
