import { useState } from 'react'
import { Button, Radio, type RadioChangeEvent } from 'antd'

const carriers = [
  { id: 'normal', name: '일반', fee: 3000 },
  { id: 'express', name: '특급', fee: 5000 },
]

export default function Controlled() {
  const [id, setId] = useState<string | null>(null)
  const selected = carriers.find(item => item.id === id)
  function change(event: RadioChangeEvent) {
    const next: unknown = event.target.value
    if (typeof next === 'string') setId(next)
  }

  return (
    <>
      <Radio.Group name="shipping" aria-label="배송비" orientation="vertical"
        value={id} onChange={change}
        options={carriers.map(item => ({ value: item.id, label: item.name }))} />
      <output>{selected ? selected.fee.toLocaleString('ko-KR') + '원' : '배송 방식을 선택하세요.'}</output>
      <Button onClick={() => setId(null)}>선택 해제</Button>
    </>
  )
}
