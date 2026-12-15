import { useState } from 'react'
import { Button, ConfigProvider, Input, Space, Switch, theme } from 'antd'

function Toolbar() {
  const [keyword, setKeyword] = useState('작업 목록')
  const { token } = theme.useToken()
  return (
    <Space wrap size={token.margin} style={{ padding: token.padding, background: token.colorFillQuaternary }}>
      <Input aria-label="키워드" value={keyword} onChange={event => setKeyword(event.target.value)} />
      <Button type="primary" onClick={() => setKeyword('')}>지우기</Button>
      <span>간격 {token.margin}px</span>
    </Space>
  )
}

export default function Global() {
  const [large, setLarge] = useState(true)
  return (
    <>
      <Switch checked={large} onChange={setLarge} aria-label="여유 있는 설정" />
      <ConfigProvider theme={{ token: {
        colorPrimary: large ? '#126b59' : '#2858c5',
        fontSize: large ? 17 : 14,
        controlHeight: large ? 44 : 32,
        margin: large ? 20 : 8,
        padding: large ? 20 : 8,
      } }}>
        <Toolbar />
      </ConfigProvider>
    </>
  )
}
