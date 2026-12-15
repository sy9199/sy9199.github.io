import { useState } from 'react'
import type { ChangeEvent, FocusEvent, KeyboardEvent, MouseEvent } from 'react'
import { Input } from 'antd'

export default function Events() {
  const [result, setResult] = useState('대기')
  function change(event: ChangeEvent<HTMLInputElement>) {
    setResult('길이 ' + event.target.value.length)
  }
  function key(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') setResult('취소')
  }
  function blur(event: FocusEvent<HTMLInputElement>) {
    setResult('확인 ' + event.currentTarget.value.trim())
  }
  function click(event: MouseEvent<HTMLButtonElement>) {
    setResult(event.currentTarget.name)
  }
  return (
    <>
      <Input aria-label="이벤트" onChange={change} onKeyDown={key} onBlur={blur} />
      <button type="button" name="저장" onClick={click}>저장</button>
      <output>{result}</output>
    </>
  )
}
