import { Checkbox } from 'antd'

export default function Group() {
  return (
    <Checkbox.Group<string> aria-label="구독 채널" defaultValue={['메일']}
      options={['메일', '문자', { value: '앱', label: '앱 (준비 중)', disabled: true }]} />
  )
}
