import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Popup() {
  return (
    <Select aria-label="위쪽에 표시" style={{ width: '100%' }}
      options={options} placement="topLeft" variant="filled"
      styles={{ popup: { root: { padding: 12, border: '1px solid #658bdb' } } }}
    />
  )
}
