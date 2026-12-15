import { useRef, useState } from 'react'
import { Input } from 'antd'

function clean(text: string) {
  return text.normalize('NFC').replace(/\D/g, '')
}

export default function Digits() {
  const [value, setValue] = useState('')
  const composing = useRef(false)

  return (
    <Input aria-label="숫자 코드" placeholder="숫자 코드" inputMode="numeric"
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
