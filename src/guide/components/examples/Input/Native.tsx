import { useState } from 'react'
import { Button, Input } from 'antd'

export default function Native() {
  const [submitted, setSubmitted] = useState('')
  return (
    <form onSubmit={event => {
      event.preventDefault()
      setSubmitted(String(new FormData(event.currentTarget).get('pin')))
    }}>
      <label htmlFor="sample-pin">샘플 코드 4자리</label>
      <Input id="sample-pin" type="text" inputMode="numeric" pattern="[0-9]{4}"
        maxLength={4} name="pin" autoComplete="off" required placeholder="0000" />
      <Button htmlType="submit">브라우저 검사</Button>
      <output>최근 통과값 {submitted}</output>
    </form>
  )
}
