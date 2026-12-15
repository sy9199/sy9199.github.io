import { useState } from 'react'
import { ConfigProvider, Button, Input, Space } from 'antd'

export default function Component() {
  const [label, setLabel] = useState('공통 설정')
  return (
    <ConfigProvider theme={{
      token: { borderRadius: 4 },
      components: { Button: { borderRadius: 24, primaryShadow: 'none' } },
    }}>
      <Space wrap>
        <Input aria-label="기본 모서리" value={label} onChange={event => setLabel(event.target.value)} />
        <Button type="primary" onClick={() => setLabel('버튼 설정')}>버튼 설정</Button>
        <Button type="primary" style={{ borderRadius: 0 }} onClick={() => setLabel('개별 지정')}>개별 지정</Button>
      </Space>
    </ConfigProvider>
  )
}
