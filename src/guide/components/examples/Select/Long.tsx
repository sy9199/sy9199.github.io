import { Select } from 'antd'

const name = '차세대 통합 주문 시스템의 대규모 고객 데이터 이관 및 운영 품질 개선 프로젝트'
const options = [{ value: 'new', label: name, title: name }]

export default function Long() {
  return (
    <Select aria-label="프로젝트 이름" style={{ width: '100%' }}
      options={options} defaultValue="new" virtual={false}
      optionRender={option => (
        <span style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>{option.label}</span>
      )}
    />
  )
}
