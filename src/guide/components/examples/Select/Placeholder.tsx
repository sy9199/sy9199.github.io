import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Placeholder() {
  return (
    <Select aria-label="배정 팀" style={{ width: '100%' }}
      options={options} placeholder="팀을 선택하세요"
    />
  )
}
