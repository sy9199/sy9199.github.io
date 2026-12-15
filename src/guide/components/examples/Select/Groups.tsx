import { Select } from 'antd'

const options = [
  { label: '제품본부', options: [{ label: '개발팀', value: 'dev' }, { label: '디자인팀', value: 'design' }] },
  { label: '경영본부', options: [{ label: '운영팀', value: 'ops' }] },
]

export default function Groups() {
  return (
    <Select aria-label="조직" style={{ width: '100%' }}
      options={options}
    />
  )
}
