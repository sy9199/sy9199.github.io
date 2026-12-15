import { Input } from 'antd'

export default function Basic() {
  return <Input.TextArea aria-label="업무 메모" rows={4} defaultValue="회의록 작성" />
}
