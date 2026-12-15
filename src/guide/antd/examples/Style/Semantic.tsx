import { Input, Select } from 'antd'

export default function Semantic() {
  return (
    <>
      <style>{`
        .order-search .order-unit { color: #175a9e; font-weight: 700; }
        .order-search .order-value { text-align: right; }
        .order-menu { border: 1px solid #5983cd; }
      `}</style>
      <Input className="order-search" aria-label="상품 수" defaultValue="12"
        style={{ maxWidth: 280 }} suffix="개"
        classNames={{ input: 'order-value', suffix: 'order-unit' }}
        styles={{ root: { backgroundColor: '#f3f7ff' } }} />
      <Select aria-label="주문 상태" placeholder="상태를 선택하세요"
        options={['접수', '배송 중', '도착'].map(value => ({ value, label: value }))}
        classNames={{ popup: { root: 'order-menu' } }}
        styles={{ popup: { root: { padding: 12 } } }} />
    </>
  )
}
