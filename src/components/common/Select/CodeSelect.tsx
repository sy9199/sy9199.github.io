import { Select, type RefSelectProps, type SelectProps } from 'antd'
import type { Ref } from 'react'

// 코드가 같아도 그룹이 다를 수 있어 그룹을 먼저 구분한다.
export interface CodeItem {
    group: string
    code: string
    name: string
    active: boolean
}

export interface CodeSelectProps extends Omit<SelectProps<string | undefined>,
    'options' | 'children' | 'fieldNames' | 'mode' | 'labelInValue'> {
    codes: readonly CodeItem[]
    group: string
    onCodeChange?: (item: CodeItem | undefined) => void
    ref?: Ref<RefSelectProps>
}

export function CodeSelect({ codes, group, onCodeChange, onChange, ...props }: CodeSelectProps) {
    const available = codes.filter(item => item.group === group && item.active)
    const options = available.map(item => ({
        value: item.code,
        label: item.name + ' (' + item.code + ')',
    }))

    return (
        <Select<string | undefined>
            {...props}
            options={options}
            onChange={(code, option) => {
                onChange?.(code, option)
                onCodeChange?.(available.find(item => item.code === code))
            }}
        />
    )
}
