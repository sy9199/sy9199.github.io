import { useState } from 'react'
import { Button } from 'antd'

type Report = (message: string) => void

function approve(id: number, report: Report, memo?: string): boolean {
  if (id <= 0) return false
  report(id + '번 승인 · ' + (memo ?? '사유 없음'))
  return true
}

export default function Functions() {
  const [result, setResult] = useState('대기')
  return (
    <>
      <Button onClick={() => approve(1, setResult)}>승인</Button>
      <Button onClick={() => approve(1, setResult, '검토 완료')}>사유 포함</Button>
      <output>{result}</output>
    </>
  )
}
