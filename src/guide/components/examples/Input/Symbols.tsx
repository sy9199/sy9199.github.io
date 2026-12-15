import { useRef, useState } from 'react'
import { Input } from 'antd'

function clean(text: string) {
  return text.normalize('NFC').replace(/[^가-힣a-zA-Z0-9 ]/g, '')
}

export default function Symbols() {
  const [value, setValue] = useState('')
  const composing = useRef(false)

  return (
    <Input aria-label="작업 제목" placeholder="작업 제목"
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
