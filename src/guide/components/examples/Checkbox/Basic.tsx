import { useState } from 'react'
import { Checkbox, type CheckboxChangeEvent } from 'antd'

export default function Basic() {
  const [enabled, setEnabled] = useState(false)
  function change(event: CheckboxChangeEvent) {
    setEnabled(event.target.checked)
  }

  return (
    <>
      <Checkbox checked={enabled} onChange={change}
        styles={{ label: { fontWeight: 600 } }}>완료 알림</Checkbox>
      <output>{enabled ? '알림 사용' : '알림 끔'}</output>
      <Checkbox disabled defaultChecked>필수 공지</Checkbox>
    </>
  )
}
