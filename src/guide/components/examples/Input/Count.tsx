import { Input } from 'antd'

export default function Count() {
  return (
    <Input aria-label="요약" maxLength={12} showCount placeholder="12자까지" />
  )
}
