import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Multiple() {
  return (
    <Select aria-label="참여 팀" style={{ width: '100%' }}
      options={options} mode="multiple" defaultValue={['design']}
    />
  )
}
