import { useState } from 'react'
import { Button } from 'antd'

const phases = ['대기', '완료'] as const
type Phase = (typeof phases)[number]

export default function Inference() {
  const [phase, setPhase] = useState<Phase | null>(null)
  const [count, setCount] = useState(0)
  const done = phase === phases[1]

  return (
    <>
      <Button onClick={() => {
        setPhase(done ? phases[0] : phases[1])
        setCount(count + 1)
      }}>상태 변경</Button>
      <output>{phase ?? '미지정'} · {count}회</output>
    </>
  )
}
