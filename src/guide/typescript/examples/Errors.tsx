import { useState } from 'react'
import { Button } from 'antd'

const items = [{ id: 1, title: '검토' }]

export default function Errors() {
  const [id, setId] = useState(1)
  const task = items.find(item => item.id === id)
  const label: string = task?.title ?? '찾을 수 없음'
  return (
    <>
      <Button onClick={() => setId(id === 1 ? 2 : 1)}>검색 ID 변경</Button>
      <output>{label}</output>
    </>
  )
}
