import { useState } from 'react'
import { InputNumber } from 'antd'

export default function Money() {
  const [amount, setAmount] = useState<number | null>(1250000)
  return (
    <>
      <InputNumber<number> aria-label="예산" suffix="원" min={0} max={999999999}
        precision={0} value={amount} onChange={setAmount}
        formatter={(value, info) => {
          if (info.userTyping) return info.input
          return value == null ? '' : Number(value).toLocaleString('ko-KR')
        }} />
      <output>저장값 {amount ?? '미입력'}</output>
    </>
  )
}
