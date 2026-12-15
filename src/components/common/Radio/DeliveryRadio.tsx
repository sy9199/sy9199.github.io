import { Radio, type RadioGroupProps } from 'antd'
import type { Ref } from 'react'

export interface DeliveryMethod {
    code: string
    name: string
    minimum: number
    closed?: boolean
}

export interface DeliveryRadioProps extends Omit<RadioGroupProps, 'options' | 'children'> {
    methods: readonly DeliveryMethod[]
    orderAmount: number
    onMethodChange?: (method: DeliveryMethod) => void
    ref?: Ref<HTMLDivElement>
}

// 옵션 비활성화와 주문 금액 변경 후 재검사에 같은 규칙을 쓴다.
export function deliveryRestriction(method: DeliveryMethod, amount: number) {
    if (method.closed) return '마감'
    if (amount < method.minimum) return method.minimum.toLocaleString('ko-KR') + '원 이상'
    return ''
}

export function DeliveryRadio({
    methods, orderAmount, onMethodChange, onChange, ...props
}: DeliveryRadioProps) {
    const options = methods.map(method => {
        const reason = deliveryRestriction(method, orderAmount)
        return {
            value: method.code,
            label: reason ? method.name + ' (' + reason + ')' : method.name,
            disabled: Boolean(reason),
        }
    })

    return (
        <Radio.Group
            {...props}
            options={options}
            onChange={event => {
                const method = methods.find(item => item.code === event.target.value)
                if (method) onMethodChange?.(method)
                onChange?.(event)
            }}
        />
    )
}
