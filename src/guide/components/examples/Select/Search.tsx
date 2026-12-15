import { Select } from 'antd'

const options = [
  { value: 'design', label: '디자인팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'ops', label: '운영팀' },
]

export default function Search() {
  return (
    <Select aria-label="팀 이름 검색" style={{ width: '100%' }}
      options={options} showSearch={{ optionFilterProp: 'label' }} placeholder="예) 개발"
    />
  )
}
