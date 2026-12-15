import { Checkbox, type CheckboxProps, type CheckboxRef } from 'antd'
import { useId, type Ref } from 'react'
import styles from './ConsentCheckbox.module.css'

export interface ConsentCheckboxProps extends CheckboxProps {
    requiredMark?: boolean
    description?: string
    canAgree?: boolean
    'aria-describedby'?: string
    ref?: Ref<CheckboxRef>
}

export function ConsentCheckbox({
    requiredMark = false, description, canAgree = true, children, disabled, ...props
}: ConsentCheckboxProps) {
    const id = useId()
    const describedBy = [props['aria-describedby'], description && id].filter(Boolean).join(' ')

    return (
        <div className={styles.consent}>
            <Checkbox
                {...props}
                disabled={canAgree ? disabled : true}
                aria-describedby={describedBy || undefined}
            >
                {children}
                {requiredMark && <span className={styles.requiredMark} aria-hidden="true">*</span>}
            </Checkbox>
            {description && <div id={id} className={styles.description}>{description}</div>}
        </div>
    )
}
