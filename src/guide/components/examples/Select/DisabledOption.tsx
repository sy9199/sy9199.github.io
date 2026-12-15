import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀 (마감)', disabled: true },
]

export default function DisabledOption() {
  return (
    <Select aria-label="배정 가능한 팀" style={{ width: '100%' }}
      options={options}
    />
  )
}
