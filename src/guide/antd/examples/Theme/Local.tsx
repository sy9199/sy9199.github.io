import { useState } from 'react'
import { Button, ConfigProvider, Input, Space, Switch, theme } from 'antd'

function Panel() {
  const [title, setTitle] = useState('미리보기')
  const { token } = theme.useToken()
  return (
    <div style={{ background: token.colorBgContainer, color: token.colorText, padding: token.padding }}>
      <Space wrap>
        미리보기
        <Input aria-label="제목" value={title} onChange={event => setTitle(event.target.value)} />
        <Button type="primary" onClick={() => setTitle('미리보기')}>복원</Button>
      </Space>
    </div>
  )
}

export default function Local() {
  const [dark, setDark] = useState(true)
  const [compact, setCompact] = useState(false)
  const base = dark ? theme.darkAlgorithm : theme.defaultAlgorithm

  return (
    <>
      <Space wrap>
        <Switch aria-label="다크 모드" checked={dark} onChange={setDark} /> 어둡게
        <Switch aria-label="작은 간격" checked={compact} onChange={setCompact} /> 조밀하게
      </Space>
      <ConfigProvider theme={{ algorithm: compact ? [base, theme.compactAlgorithm] : base }}>
        <Panel />
      </ConfigProvider>
      <Panel />
    </>
  )
}
