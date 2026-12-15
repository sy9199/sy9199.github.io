import { Input } from 'antd'

export default function ReadOnly() {
  return (
    <Input aria-label="작업 코드" readOnly defaultValue="TASK-42" />
  )
}
