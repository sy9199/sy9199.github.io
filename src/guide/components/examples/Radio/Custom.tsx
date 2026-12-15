import { useState } from 'react'
import { Switch } from 'antd'
import { DeliveryRadio, deliveryRestriction, type DeliveryMethod } from '@/components/common/Radio/DeliveryRadio'

const methods: DeliveryMethod[] = [
    { code: 'regular', name: '일반 배송', minimum: 0 },
    { code: 'express', name: '특급 배송', minimum: 50000 },
    { code: 'early', name: '새벽 배송', minimum: 0, closed: true },
]

export default function Custom() {
    const [amount, setAmount] = useState(30000)
    const [selected, setSelected] = useState<DeliveryMethod | null>(null)

    return (
        <>
            <div className="button-group">
                <Switch aria-label="주문 금액 6만 원으로 변경" checked={amount === 60000} onChange={checked => {
                    const next = checked ? 60000 : 30000
                    setAmount(next)
                    if (selected && deliveryRestriction(selected, next)) setSelected(null)
                }} />
                주문 금액 {amount.toLocaleString('ko-KR')}원
            </div>
            <DeliveryRadio name="delivery-policy" aria-label="배송 방법" orientation="vertical"
                methods={methods} orderAmount={amount} value={selected?.code ?? null}
                onMethodChange={setSelected} />
            <output>선택 코드 · {selected?.code ?? '미선택'}</output>
        </>
    )
}
