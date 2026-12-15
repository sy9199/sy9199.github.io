import { useId, useRef, useState, type ComponentPropsWithoutRef, type KeyboardEvent } from 'react'
import styles from './Native.module.css'

type MemoProps = ComponentPropsWithoutRef<'textarea'> & {
    label: string
}

export function Memo({ label, id, className, ...props }: MemoProps) {
    const generatedId = useId()
    const fieldId = id ?? generatedId

    return (
        <div>
            <label className={styles.label} htmlFor={fieldId}>{label}</label>
            <textarea {...props} id={fieldId} className={[styles.field, className].join(' ')} />
        </div>
    )
}

export default function TextareaExample() {
    const [draft, setDraft] = useState('')
    const [saved, setSaved] = useState('')
    const composing = useRef(false)
    const hint = useId()
    const limit = 200

    function save() {
        if (!composing.current) setSaved(draft)
    }

    function keyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey)) return
        if (event.nativeEvent.isComposing || composing.current || event.repeat) return
        event.preventDefault()
        save()
    }

    return (
        <div className={styles.demo}>
            <Memo
                name="memo"
                label="인수인계 메모"
                placeholder="여러 줄로 작성해 보세요"
                rows={4}
                maxLength={limit}
                value={draft}
                aria-describedby={hint}
                onChange={event => setDraft(event.currentTarget.value)}
                onCompositionStart={() => { composing.current = true }}
                onCompositionEnd={() => { composing.current = false }}
                onKeyDown={keyDown}
            />
            <div className={styles.actions}>
                <span id={hint} className={styles.hint}>Ctrl 또는 ⌘ + Enter로 저장</span>
                <span className={styles.hint}>{draft.length} / {limit}</span>
            </div>
            <div className={styles.actions}>
                <button type="button" className={styles.button + ' ' + styles.primary} onClick={save}>저장</button>
                <button type="button" className={styles.button} onClick={() => setDraft(saved)}>마지막 저장값 복원</button>
            </div>
            <output className={styles.status}>저장 내용{'\n'}{saved || '없음'}</output>
        </div>
    )
}
