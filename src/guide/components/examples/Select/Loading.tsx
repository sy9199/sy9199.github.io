import { Select } from 'antd'

export default function Loading() {
  return (
    <Select aria-label="조회 중" style={{ width: '100%' }}
      loading disabled placeholder="불러오는 중…"
    />
  )
}
