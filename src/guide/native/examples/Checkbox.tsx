import { useState, type ChangeEvent, type ComponentPropsWithoutRef } from 'react'
import styles from './Native.module.css'

type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
    label: string
    indeterminate?: boolean
}

export function Checkbox({ label, indeterminate = false, ...props }: CheckboxProps) {
    return (
        <label className={styles.choice}>
            <input
                {...props}
                type="checkbox"
                ref={node => {
                    // 부분 선택은 HTML 속성으로 전달할 수 없어 DOM 속성에 반영한다.
                    if (node) node.indeterminate = indeterminate
                }}
            />
            {label}
        </label>
    )
}

const channels = ['이메일', '문자', '앱 푸시']

export default function CheckboxExample() {
    const [selected, setSelected] = useState(['이메일'])
    const all = selected.length === channels.length
    const partial = selected.length > 0 && !all

    function change(event: ChangeEvent<HTMLInputElement>) {
        const { checked, value } = event.currentTarget
        setSelected(previous => checked
            ? [...previous, value]
            : previous.filter(item => item !== value))
    }

    return (
        <div className={styles.demo}>
            <fieldset>
                <legend>알림을 받을 채널</legend>
                <Checkbox
                    label="전체 선택"
                    checked={all}
                    indeterminate={partial}
                    onChange={event => setSelected(event.currentTarget.checked ? channels : [])}
                />
                {channels.map(channel => (
                    <Checkbox
                        key={channel}
                        label={channel}
                        name="channels"
                        value={channel}
                        checked={selected.includes(channel)}
                        onChange={change}
                    />
                ))}
            </fieldset>
            <output className={styles.status}>
                {selected.length}개 선택 · {selected.join(', ') || '없음'}
            </output>
        </div>
    )
}
