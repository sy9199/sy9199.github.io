import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Disabled() {
  return (
    <Select aria-label="마감된 팀" style={{ width: '100%' }}
      options={options} disabled defaultValue="dev"
    />
  )
}
