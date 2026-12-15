import { Input, type GetProps } from 'antd'
import { useId } from 'react'
import styles from './LimitedTextarea.module.css'

// 한글 자모와 결합 이모지를 화면에서 읽는 단위로 센다.
const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('ko', { granularity: 'grapheme' })
    : null

function characters(text: string) {
    return segmenter ? Array.from(segmenter.segment(text), part => part.segment) : Array.from(text)
}

export interface LimitedTextareaProps extends Omit<GetProps<typeof Input.TextArea>,
    'count' | 'showCount' | 'maxLength'> {
    limit?: number
    description?: string
}

export function LimitedTextarea({ limit = 200, description, ...props }: LimitedTextareaProps) {
    const id = useId()
    const describedBy = [props['aria-describedby'], description && id].filter(Boolean).join(' ')

    return (
        <div className={styles.memo}>
            <Input.TextArea
                {...props}
                aria-describedby={describedBy || undefined}
                count={{
                    max: limit,
                    show: true,
                    strategy: text => characters(text).length,
                    exceedFormatter: (text, { max }) => characters(text).slice(0, max).join(''),
                }}
            />
            {description && <span id={id} className={styles.description}>{description}</span>}
        </div>
    )
}
