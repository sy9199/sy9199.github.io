import { Button, Space } from 'antd'
import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)

  return (
    <Space>
      <Button type="primary" onClick={() => setCount(value => value + 1)}>
        클릭 <span aria-live="polite">{count}회</span>
      </Button>
      <Button disabled={!count} onClick={() => setCount(0)}>초기화</Button>
    </Space>
  )
}
