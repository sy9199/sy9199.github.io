import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Clear() {
  return (
    <Select aria-label="필터" style={{ width: '100%' }}
      options={options} allowClear defaultValue="ops" placeholder="전체 팀"
    />
  )
}
