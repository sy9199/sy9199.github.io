import { useState } from 'react'
import { Button } from 'antd'

function prepare(task, patch) {
  const next = { ...task, ...patch }
  return { title: next.title, note: next.note ?? '없음' }
}

const task = { id: 1, title: '일정' }
const notes = { ok: '완료', hold: '보류' }

export default function Utilities() {
  const [data, setData] = useState(prepare(task, {}))
  return (
    <>
      <Button onClick={() => setData(prepare(task, { note: notes.ok }))}>완료</Button>
      <Button onClick={() => setData(prepare(task, { note: notes.hold }))}>보류</Button>
      <output>{data.title} · {data.note}</output>
    </>
  )
}
