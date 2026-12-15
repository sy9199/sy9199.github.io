import { useState } from 'react'
import { Button, Input } from 'antd'

export default function Controlled() {
  const [value, setValue] = useState('디자인 검토')
  const invalid = !value.trim()

  return (
    <>
      <Input aria-label="필수 작업" value={value} allowClear
        onChange={event => setValue(event.target.value)}
        status={invalid ? 'error' : undefined} aria-invalid={invalid}
        aria-describedby={invalid ? 'required-message' : undefined} />
      {invalid && <span id="required-message" role="alert">작업을 입력하세요.</span>}
      <Button onClick={() => setValue('디자인 검토')}>원래 값으로</Button>
    </>
  )
}
