import { useState } from 'react'
import { Button } from 'antd'

function formatId(value: unknown): string {
  if (typeof value !== 'number') return '숫자 ID가 필요합니다.'
  return 'TASK-' + value.toFixed(0)
}

export default function Difference() {
  const [valid, setValid] = useState(true)
  const input = valid ? 42 : '42'
  return (
    <>
      <Button onClick={() => setValid(!valid)}>입력 타입 전환</Button>
      <output>{typeof input} · {formatId(input)}</output>
    </>
  )
}
