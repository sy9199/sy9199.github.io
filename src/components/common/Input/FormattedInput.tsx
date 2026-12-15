import { Input, InputNumber, type GetRef, type InputNumberProps, type InputProps, type InputRef } from 'antd'
import { useState, type Ref } from 'react'

// 표시 문자열과 별도로 부모는 숫자로 구성된 원문을 보관한다.
export interface FormattedInputProps extends Omit<InputProps, 'value' | 'defaultValue' | 'type' | 'maxLength'> {
    format: 'phone' | 'digits'
    value: string
    onValueChange: (digits: string) => void
    ref?: Ref<InputRef>
}

export function FormattedInput({
    format, value, onValueChange, onChange, onFocus, onBlur,
    onCompositionStart, onCompositionEnd, ...props
}: FormattedInputProps) {
    const [editing, setEditing] = useState(false)
    const [composition, setComposition] = useState<string | null>(null)
    const phone = format === 'phone'
    const display = phone && !editing
        ? value.replace(/^(010)(\d{4})(\d{4})$/, '$1-$2-$3')
        : value

    function update(text: string) {
        const digits = text.replace(/\D/g, '')
        const next = phone ? digits.slice(0, 11) : digits
        if (next !== value) onValueChange(next)
    }

    return (
        <Input
            inputMode={phone ? 'tel' : 'numeric'}
            {...props}
            type={phone ? 'tel' : 'text'}
            value={composition ?? display}
            onFocus={event => {
                setEditing(true)
                onFocus?.(event)
            }}
            onBlur={event => {
                setEditing(false)
                onBlur?.(event)
            }}
            onCompositionStart={event => {
                setComposition(event.currentTarget.value)
                onCompositionStart?.(event)
            }}
            onCompositionEnd={event => {
                setComposition(null)
                update(event.currentTarget.value)
                onCompositionEnd?.(event)
            }}
            onChange={event => {
                if (composition === null) update(event.target.value)
                else setComposition(event.target.value)
                onChange?.(event)
            }}
        />
    )
}

// 원화 예산은 음수와 소수점을 허용하지 않고 잔여 예산을 상한으로 사용한다.
export interface WonInputProps extends Omit<InputNumberProps<string>,
    'min' | 'max' | 'precision' | 'stringMode' | 'formatter' | 'parser'> {
    remainingBudget: string
    ref?: Ref<GetRef<typeof InputNumber>>
}

export function WonInput({ remainingBudget, ...props }: WonInputProps) {
    return (
        <InputNumber<string>
            suffix="원"
            inputMode="numeric"
            {...props}
            min="0"
            max={remainingBudget}
            precision={0}
            stringMode
            formatter={value => value?.replace(/\B(?=(\d{3})+(?!\d))/g, ',') ?? ''}
            parser={text => text?.replace(/,/g, '') ?? ''}
        />
    )
}
