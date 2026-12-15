import { useState } from 'react'
import { Button } from 'antd'

type Task = { id: number, title: string, note?: string }
type Draft = Omit<Task, 'id'>
type Update = Partial<Pick<Task, 'title' | 'note'>>
type Ready = Required<Draft>
type Note = NonNullable<Task['note']>

function prepare(task: Task, patch: Update): Ready {
  const next = { ...task, ...patch }
  return { title: next.title, note: next.note ?? '없음' }
}

const task: Parameters<typeof prepare>[0] = { id: 1, title: '일정' }
const notes: Record<'ok' | 'hold', Note> = { ok: '완료', hold: '보류' }

export default function Utilities() {
  const [data, setData] = useState<ReturnType<typeof prepare>>(prepare(task, {}))
  return (
    <>
      <Button onClick={() => setData(prepare(task, { note: notes.ok }))}>완료</Button>
      <Button onClick={() => setData(prepare(task, { note: notes.hold }))}>보류</Button>
      <output>{data.title} · {data.note}</output>
    </>
  )
}
