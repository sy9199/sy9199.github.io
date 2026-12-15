import { useState } from 'react'
import { Button, Checkbox, Space } from 'antd'

const channels = [
  { id: 'mail', name: '메일' },
  { id: 'sms', name: '문자' },
  { id: 'push', name: '앱 푸시' },
]

export default function All() {
  const [ids, setIds] = useState<string[]>(['mail'])
  const all = channels.map(channel => channel.id)
  const checked = all.length > 0 && ids.length === all.length

  return (
    <>
      <Checkbox checked={checked} indeterminate={ids.length > 0 && !checked}
        onChange={event => setIds(event.target.checked ? all : [])}>전체 채널</Checkbox>
      <Checkbox.Group<string> aria-label="수신 채널" value={ids} onChange={setIds}
        options={channels.map(channel => ({ value: channel.id, label: channel.name }))} />
      <Space wrap>
        <Button onClick={() => setIds(all)}>전체 선택</Button>
        <Button onClick={() => setIds([])}>전체 해제</Button>
      </Space>
      <output>선택 {ids.length}개 · {ids.join(', ')}</output>
    </>
  )
}
