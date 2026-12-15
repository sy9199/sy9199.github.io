import { useState } from 'react'
import { Select } from 'antd'

const teams = [
  { id: 1, name: '개발', area: '서울' },
  { id: 2, name: '기획', area: '부산' },
]

function read(item, key) {
  return item[key]
}

function choose(items, id) {
  return items.find(item => item.id === id)
}

export default function Generics() {
  const [id, setId] = useState(1)
  const team = choose(teams, id)
  return (
    <>
      <Select aria-label="팀" value={id} onChange={setId}
        options={teams} fieldNames={{ value: 'id', label: 'name' }} />
      <output>{team && read(team, 'area')}</output>
    </>
  )
}
