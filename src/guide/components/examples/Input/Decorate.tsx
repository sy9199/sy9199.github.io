import { Input } from 'antd'

export default function Decorate() {
  return (
    <Input aria-label="홈페이지" prefix="https://" suffix=".kr" variant="filled"
      styles={{ prefix: { color: '#2351a1' } }} />
  )
}
