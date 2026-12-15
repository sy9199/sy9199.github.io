import { useId, useRef, useState, type ChangeEvent, type ComponentPropsWithoutRef, type KeyboardEvent } from 'react'
import styles from './Native.module.css'

type TextInputProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
    label: string
    error?: string
}

export function TextInput({ label, error, id, className, ...props }: TextInputProps) {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const help = [props['aria-describedby'], error && inputId + '-error'].filter(Boolean).join(' ')

    return (
        <div>
            <label className={styles.label} htmlFor={inputId}>{label}</label>
            <input
                {...props}
                type="text"
                id={inputId}
                className={[styles.field, className].join(' ')}
                aria-invalid={error ? true : props['aria-invalid']}
                aria-describedby={help || undefined}
            />
            {error && <span className={styles.error} id={inputId + '-error'} role="alert">{error}</span>}
        </div>
    )
}

export default function InputExample() {
    const [draft, setDraft] = useState('')
    const [applied, setApplied] = useState('')
    const [error, setError] = useState('')
    const composing = useRef(false)

    function change(event: ChangeEvent<HTMLInputElement>) {
        setDraft(event.currentTarget.value)
        setError('')
    }

    function apply() {
        if (composing.current) return
        const keyword = draft.trim()
        if (!keyword) {
            setError('검색어를 입력하세요.')
            return
        }
        setApplied(keyword)
    }

    function keyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.repeat) return
        apply()
    }

    return (
        <div className={styles.demo}>
            <TextInput
                label="작업 검색어"
                name="keyword"
                required
                placeholder="검색어를 입력하세요"
                enterKeyHint="search"
                value={draft}
                error={error}
                onChange={change}
                onCompositionStart={() => { composing.current = true }}
                onCompositionEnd={() => { composing.current = false }}
                onKeyDown={keyDown}
            />
            <div className={styles.actions}>
                <button type="button" className={styles.button + ' ' + styles.primary} onClick={apply}>
                    적용
                </button>
                <button type="button" className={styles.button} onClick={() => {
                    setDraft('')
                    setApplied('')
                    setError('')
                }}>초기화</button>
            </div>
            <output className={styles.status}>적용한 검색어 · {applied || '없음'}</output>
        </div>
    )
}
