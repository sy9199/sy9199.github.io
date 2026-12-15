import { useRef, useState } from 'react'
import { Input } from 'antd'

function clean(text: string) {
  return text.normalize('NFC').replace(/[^가-힣ㄱ-ㅎㅏ-ㅣ ]/g, '')
}

export default function Korean() {
  const [value, setValue] = useState('')
  const composing = useRef(false)

  return (
    <Input aria-label="한글 이름" placeholder="한글 이름"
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
