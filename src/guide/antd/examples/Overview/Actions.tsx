import { useState } from 'react'
import { Button, Space, Tag } from 'antd'
import { CheckOutlined, UndoOutlined } from '@ant-design/icons'

export default function Actions() {
  const [done, setDone] = useState(false)
  return (
    <Space wrap>
      <Tag color={done ? 'green' : 'blue'}>{done ? '완료' : '검토 중'}</Tag>
      <Button type="primary" icon={<CheckOutlined />} disabled={done}
        onClick={() => setDone(true)}>검토 완료</Button>
      <Button icon={<UndoOutlined />} aria-label="완료 취소"
        disabled={!done} onClick={() => setDone(false)} />
    </Space>
  )
}
