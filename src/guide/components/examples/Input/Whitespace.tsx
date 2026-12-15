import { useState } from 'react'
import { Input } from 'antd'

export default function Whitespace() {
  const [value, setValue] = useState('')
  return (
    <>
      <Input aria-label="이름" value={value} onChange={event => setValue(event.target.value)}
        onBlur={() => setValue(value.trim())} />
      <output>{JSON.stringify(value)}</output>
    </>
  )
}
