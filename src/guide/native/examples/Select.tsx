import { useId, useState, type ChangeEvent, type ComponentPropsWithoutRef } from 'react'
import styles from './Native.module.css'

type SelectProps = ComponentPropsWithoutRef<'select'> & {
    label: string
}

export function Select({ label, id, className, ...props }: SelectProps) {
    const generatedId = useId()
    const fieldId = id ?? generatedId

    return (
        <div>
            <label htmlFor={fieldId} className={styles.label}>{label}</label>
            <select {...props} id={fieldId} className={[styles.field, className].join(' ')} />
        </div>
    )
}

export default function SelectExample() {
    const [team, setTeam] = useState('')
    const [submitted, setSubmitted] = useState('')

    function change(event: ChangeEvent<HTMLSelectElement>) {
        setTeam(event.currentTarget.value)
    }

    return (
        <form className={styles.demo} onSubmit={event => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            setSubmitted(String(data.get('team')))
        }}>
            <Select label="담당 팀" name="team" value={team} onChange={change} required>
                <option value="">팀을 선택하세요</option>
                <optgroup label="제품본부">
                    <option value="design">디자인팀</option>
                    <option value="dev">개발팀</option>
                </optgroup>
                <optgroup label="경영본부">
                    <option value="ops" disabled>운영팀 (마감)</option>
                    <option value="hr">인사팀</option>
                </optgroup>
            </Select>
            <div className={styles.actions}>
                <button type="submit" className={styles.button + ' ' + styles.primary}>제출</button>
                <button type="button" className={styles.button} onClick={() => {
                    setTeam('')
                    setSubmitted('')
                }}>초기화</button>
            </div>
            <output className={styles.status}>
                현재 값 · {team || '미선택'} / 마지막 제출 · {submitted || '없음'}
            </output>
        </form>
    )
}
