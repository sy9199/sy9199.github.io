import { useRef, useState } from 'react'
import { Input, type InputProps } from 'antd'

export default function Events() {
  const composing = useRef(false)
  const [logs, setLogs] = useState<string[]>([])
  const [count, setCount] = useState(0)

  function record(name: string) {
    setLogs(previous => [...previous.slice(-9), name])
  }

  const enter: InputProps['onPressEnter'] = event => {
    if (composing.current || event.nativeEvent.isComposing || event.repeat) return
    record('onPressEnter')
    setCount(value => value + 1)
  }

  return (
    <>
      <Input aria-label="이벤트 기록" placeholder="한글 조합 후 Enter"
        onFocus={() => record('onFocus')}
        onBlur={() => record('onBlur')}
        onInput={() => record('onInput')}
        onChange={event => record('onChange ' + event.target.value)}
        onKeyDown={event => record('onKeyDown ' + event.key)}
        onPressEnter={enter}
        onCompositionStart={() => { composing.current = true; record('조합 시작') }}
        onCompositionEnd={() => { composing.current = false; record('조합 종료') }}
        onPaste={event => record('붙여넣기 ' + event.clipboardData.getData('text').length + '자')}
      />
      <output>Enter 처리 {count}회</output>
      <div>{logs.join(' → ')}</div>
    </>
  )
}
