import { useRef, useState } from 'react'
import { Button } from 'antd'

function useDraft(initial: string) {
  const [text, setText] = useState(initial)
  const ref = useRef<HTMLInputElement>(null)
  function reset() {
    setText(initial)
    ref.current?.focus()
  }
  return { ref, text, setText, reset }
}

export default function Hooks() {
  const draft = useDraft('초안')
  return (
    <>
      <input aria-label="초안" ref={draft.ref} value={draft.text}
        onChange={event => draft.setText(event.target.value)} />
      <Button onClick={draft.reset}>복원하고 포커스 이동</Button>
    </>
  )
}
