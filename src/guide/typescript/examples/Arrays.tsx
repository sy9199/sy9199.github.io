import { useState } from 'react'
import { Button } from 'antd'

type Task = { readonly id: number, title: string, owner?: string | null }

const tasks = [
  { id: 1, title: '명세 정리', owner: '현우' },
  { id: 2, title: '리뷰', owner: null },
  { id: 3, title: '배포' },
] satisfies Task[]

function labels(list: readonly Task[]) {
  return list.map(task => task.title + ' · ' + (task.owner ?? '미배정'))
}

export default function Arrays() {
  const [all, setAll] = useState(true)
  const visible = all ? tasks : tasks.filter(task => !task.owner)
  return (
    <>
      <Button onClick={() => setAll(!all)}>전체 / 미배정</Button>
      <output>{labels(visible).join(' / ')}</output>
    </>
  )
}
