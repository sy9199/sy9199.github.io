import { Segmented } from 'antd'
import { useState } from 'react'
import { Icon, iconNames } from '@/components/common/Icon/Icon'
import { bindClassNames } from '@/utils/classNames'
import styles from './Gallery.module.css'

const cx = bindClassNames(styles)

export default function Gallery() {
    const [size, setSize] = useState(16)
    const [color, setColor] = useState('기본')

    return (
        <div className={cx('gallery')}>
            <div className="button-group buttons-center">
                <Segmented aria-label="아이콘 크기" value={size} onChange={setSize}
                    options={[16, 24, 32].map(value => ({ value, label: value + 'px' }))} />
                <Segmented aria-label="아이콘 색상" value={color} onChange={setColor}
                    options={['기본', '파랑', '초록']} />
            </div>
            <ul className={cx('samples')}>
                {iconNames.map(name => (
                    <li key={name}>
                        <Icon name={name} size={size} className={cx({
                            blue: color === '파랑',
                            green: color === '초록',
                        })} />
                        <code>{name}</code>
                    </li>
                ))}
            </ul>
        </div>
    )
}
