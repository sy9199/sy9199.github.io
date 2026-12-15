import { useId, useState, type ChangeEvent, type ComponentPropsWithoutRef } from 'react'
import styles from './Native.module.css'

type RadioProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'value'> & {
    label: string
    value: string
}

export function Radio({ label, ...props }: RadioProps) {
    return (
        <label className={styles.choice}>
            <input {...props} type="radio" />
            {label}
        </label>
    )
}

const speeds = [
    { value: 'normal', label: '일반 배송' },
    { value: 'express', label: '특급 배송' },
    { value: 'dawn', label: '새벽 배송 (마감)', disabled: true },
]

export default function RadioExample() {
    const groupName = useId()
    const [speed, setSpeed] = useState('normal')

    function change(event: ChangeEvent<HTMLInputElement>) {
        setSpeed(event.currentTarget.value)
    }

    return (
        <div className={styles.demo}>
            <fieldset>
                <legend>배송 방식</legend>
                {speeds.map(option => (
                    <Radio
                        key={option.value}
                        {...option}
                        name={groupName}
                        checked={speed === option.value}
                        onChange={change}
                    />
                ))}
            </fieldset>
            <div className={styles.actions}>
                <button className={styles.button} type="button" onClick={() => setSpeed('normal')}>기본값 복원</button>
                <button className={styles.button} type="button" onClick={() => setSpeed('')}>선택 해제</button>
            </div>
            <output className={styles.status}>저장할 코드 · {speed || '미선택'}</output>
        </div>
    )
}
