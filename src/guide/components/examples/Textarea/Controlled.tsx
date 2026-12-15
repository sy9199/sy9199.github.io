import { useRef, useState } from 'react'
import { Button, Input, type GetProps } from 'antd'

export default function Controlled() {
  const [draft, setDraft] = useState('')
  const [saved, setSaved] = useState('')
  const composing = useRef(false)
  const invalid = !draft.trim()
  const change: GetProps<typeof Input.TextArea>['onChange'] = event => setDraft(event.target.value)

  return (
    <>
      <Input.TextArea aria-label="인수인계" value={draft} onChange={change}
        onCompositionStart={() => { composing.current = true }}
        onCompositionEnd={() => { composing.current = false }}
        onKeyDown={event => {
          if (event.key === 'Enter' && event.ctrlKey && !event.repeat &&
              !composing.current && !event.nativeEvent.isComposing) {
            event.preventDefault()
            if (!invalid) setSaved(draft.trim())
          }
        }}
        status={invalid ? 'error' : undefined} aria-invalid={invalid}
        aria-describedby="memo-help" />
      <span id="memo-help">{invalid ? '내용이 필요합니다.' : 'Ctrl + Enter로 저장'}</span>
      <Button disabled={invalid} onClick={() => setSaved(draft.trim())}>저장</Button>
      <Button onClick={() => { setDraft(''); setSaved('') }}>초기화</Button>
      <output style={{ whiteSpace: 'pre-wrap' }}>저장 내용{'\n'}{saved}</output>
    </>
  )
}
