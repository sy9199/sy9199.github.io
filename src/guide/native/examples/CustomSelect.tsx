import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import styles from './Native.module.css'

type Option = { value: string, label: string, disabled?: boolean }

type CustomSelectProps = {
    label: string
    options: readonly Option[]
    value: string
    onValueChange: (value: string) => void
    name?: string
    disabled?: boolean
}

export function CustomSelect({ label, options, value, onValueChange, name, disabled }: CustomSelectProps) {
    const id = useId()
    const [active, setActive] = useState<string | null>(null)
    const enabled = options.filter(option => !option.disabled)
    const selected = options.find(option => option.value === value)
    const index = enabled.findIndex(option => option.value === active)
    const open = !disabled && index >= 0
    const activeId = open ? id + '-' + options.indexOf(enabled[index]) : undefined
    const search = useRef({ text: '', time: 0 })

    // DOM 포커스는 버튼에 둔다. 이동한 항목이 목록 밖에 있으면 보이도록 스크롤한다.
    useEffect(() => {
        if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' })
    }, [activeId])

    function close() {
        setActive(null)
        search.current.text = ''
    }

    function expand() {
        const first = enabled.find(option => option.value === value) ?? enabled[0]
        if (first) setActive(first.value)
    }

    function choose(option: Option) {
        if (option.disabled) return
        onValueChange(option.value)
        close()
    }

    function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
        if (event.nativeEvent.isComposing || event.ctrlKey || event.metaKey) return
        const { key } = event
        if (key === 'Tab') {
            if (open) choose(enabled[index])
            return
        }
        if (key === 'Escape' && open) {
            event.preventDefault()
            event.stopPropagation()
            close()
            return
        }
        if (key === 'Enter' || key === ' ') {
            event.preventDefault()
            if (event.repeat) return
            if (open) choose(enabled[index])
            else expand()
        } else if (key === 'Home' || key === 'End') {
            event.preventDefault()
            setActive(enabled[key === 'Home' ? 0 : enabled.length - 1].value)
        } else if (key === 'ArrowDown' || key === 'ArrowUp') {
            event.preventDefault()
            if (!open) return expand()
            const next = index + (key === 'ArrowDown' ? 1 : -1)
            if (enabled[next]) setActive(enabled[next].value)
        } else if (key.length === 1 && !event.altKey) {
            const now = event.timeStamp
            const prefix = now - search.current.time < 700 ? search.current.text : ''
            const text = prefix + key.toLowerCase()
            search.current = { text, time: now }
            const match = enabled.find(option =>
                option.label.toLowerCase().startsWith(text) || option.value.toLowerCase().startsWith(text))
            if (match) setActive(match.value)
        }
    }

    return (
        <div>
            <label className={styles.label} id={id + '-label'} htmlFor={id}>{label}</label>
            <button
                id={id}
                type="button"
                role="combobox"
                className={styles.field + ' ' + styles.trigger}
                aria-labelledby={id + '-label'}
                aria-controls={id + '-list'}
                aria-expanded={open}
                aria-activedescendant={activeId}
                disabled={disabled || !enabled.length}
                onClick={event => {
                    event.currentTarget.focus()
                    if (open) close()
                    else expand()
                }}
                onBlur={close}
                onKeyDown={keyDown}
            >
                {selected?.label ?? '팀을 선택하세요'}
            </button>
            <div
                id={id + '-list'}
                role="listbox"
                className={styles.list}
                aria-labelledby={id + '-label'}
                hidden={!open}
                onMouseDown={event => event.preventDefault()}
            >
                {options.map((option, i) => (
                    <div
                        key={option.value}
                        id={id + '-' + i}
                        role="option"
                        className={styles.option}
                        aria-selected={option.value === value}
                        aria-disabled={option.disabled}
                        data-active={option.value === active}
                        onClick={() => choose(option)}
                    >
                        {option.label}
                        {option.value === value && <span aria-hidden="true">✓</span>}
                    </div>
                ))}
            </div>
            {name && <input type="hidden" name={name} value={value} disabled={disabled || !enabled.length} />}
        </div>
    )
}

const teams = [
    { label: '디자인팀', value: 'design' },
    { label: '개발팀', value: 'dev' },
    { label: '운영팀 (마감)', value: 'ops', disabled: true },
    { label: '인사팀', value: 'hr' },
    { label: '기획팀', value: 'planning' },
    { label: '영업팀', value: 'sales' },
]

export default function CustomSelectExample() {
    const [team, setTeam] = useState('dev')

    return (
        <div className={styles.demo}>
            <CustomSelect label="담당 팀 직접 선택" options={teams}
                name="customTeam" value={team} onValueChange={setTeam} />
            <div className={styles.actions}>
                <button type="button" className={styles.button} onClick={() => setTeam('')}>선택 해제</button>
                <output className={styles.status}>확정된 값 · {team || '미선택'}</output>
            </div>
        </div>
    )
}
