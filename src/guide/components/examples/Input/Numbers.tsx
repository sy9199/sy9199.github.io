import { useState } from 'react'
import { Input, InputNumber } from 'antd'

export default function Numbers() {
  const [raw, setRaw] = useState('2')
  const [quantity, setQuantity] = useState<number | null>(2)

  return (
    <>
      <label>HTML 숫자 입력
        <Input type="number" value={raw} onChange={event => setRaw(event.target.value)} />
      </label>
      <InputNumber<number> aria-label="수량" min={0} precision={0}
        value={quantity} onChange={setQuantity} />
      <output>문자열 {JSON.stringify(raw)} · 수량 {quantity ?? '비어 있음'}</output>
    </>
  )
}
