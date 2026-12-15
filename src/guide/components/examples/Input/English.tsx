import { useRef, useState } from 'react'
import { Input } from 'antd'

function clean(text: string) {
  return text.normalize('NFC').replace(/[^a-zA-Z]/g, '')
}

export default function English() {
  const [value, setValue] = useState('')
  const composing = useRef(false)

  return (
    <Input aria-label="영문 ID" placeholder="영문 ID"
      value={value}
      onCompositionStart={() => { composing.current = true }}
      onCompositionEnd={event => {
        composing.current = false
        setValue(clean(event.currentTarget.value))
      }}
      onChange={event => {
        const next = event.target.value
        setValue(composing.current ? next : clean(next))
      }}
    />
  )
}
