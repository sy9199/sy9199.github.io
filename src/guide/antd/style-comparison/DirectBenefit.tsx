import { useState } from 'react'
import { Checkbox, Form, Radio } from 'antd'
import styles from './Benefit.module.css'

const radioClasses = {
    root: styles['radio-group'],
    item: styles['radio-item'],
}

export default function DirectBenefit() {
    const [isActive, setActive] = useState(true)
    const [isDisabled, setDisabled] = useState(false)
    const gridClass = `form-grid ${styles.criteria}`
    const itemClass = [
        styles.item,
        isActive && styles.active,
        isDisabled && styles.disabled,
    ].filter(Boolean).join(' ')

    return (
        <Form className={`${styles.container} ${styles.content}`}>
            <div className="button-group">
                <Checkbox checked={isActive} onChange={e => setActive(e.target.checked)}>강조 표시</Checkbox>
                <Checkbox checked={isDisabled} onChange={e => setDisabled(e.target.checked)}>입력 잠금</Checkbox>
            </div>

            <div className={itemClass}>
                <div className={gridClass}>
                    <strong>급여구분</strong>
                    <Radio.Group
                        aria-label="급여구분"
                        defaultValue="퇴직급여"
                        disabled={isDisabled}
                        options={['퇴직급여', '퇴직격려']}
                        classNames={radioClasses}
                    />
                </div>
            </div>

            <output className={styles['class-result']}>
                조건부 클래스<code>{itemClass}</code>
                전역 + 로컬<code>{gridClass}</code>
            </output>
        </Form>
    )
}
