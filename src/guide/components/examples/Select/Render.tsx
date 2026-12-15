import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Render() {
  return (
    <Select aria-label="팀 코드 확인" style={{ width: '100%' }}
      options={options} optionRender={option => <span>{option.label} · {option.value}</span>}
    />
  )
}
