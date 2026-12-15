import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Limit() {
  return (
    <Select aria-label="최대 두 팀" style={{ width: '100%' }}
      options={options} mode="multiple" maxCount={2} placeholder="최대 두 팀"
    />
  )
}
