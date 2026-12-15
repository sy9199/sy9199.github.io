import { Select } from 'antd'

export default function Empty() {
  return (
    <Select aria-label="남은 팀" style={{ width: '100%' }}
      options={[]} notFoundContent="배정 가능한 팀이 없습니다"
    />
  )
}
