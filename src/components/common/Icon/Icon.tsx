import { bindClassNames } from '@/utils/classNames'
import styles from './Icon.module.css'
import spriteUrl from './sprite.svg?no-inline'

const cx = bindClassNames(styles)

// sprite.svg의 symbol id를 가이드 목록과 공유하고 name의 오타를 컴파일 시점에 확인한다.
export const iconNames = ['pension', 'members', 'apps', 'chevron-down', 'close', 'search'] as const
export type IconName = typeof iconNames[number]

export type IconProps = {
    name: IconName
    size?: number
    className?: string
    'aria-label'?: string
}

export function Icon({ name, size = 16, className, 'aria-label': label }: IconProps) {
    return (
        <svg className={cx('icon', className)} width={size} height={size} focusable="false"
            aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>
            <use href={spriteUrl + '#' + name} />
        </svg>
    )
}
