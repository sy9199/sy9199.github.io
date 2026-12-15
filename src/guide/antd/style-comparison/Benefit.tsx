import { useState } from 'react'
import { Checkbox, Form, Radio } from 'antd'
import { bindClassNames } from '@/utils/classNames'
import styles from './Benefit.module.css'

const cx = bindClassNames(styles)

export default function Benefit() {
    const [isActive, setActive] = useState(true)
    const [isDisabled, setDisabled] = useState(false)
    const gridClass = cx('form-grid criteria')
    const itemClass = cx('item', { active: isActive, disabled: isDisabled })

    return (
        <Form className={cx('container content')}>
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
                        classNames={{
                            root: cx('radio-group'),
                            item: cx('radio-item'),
                        }}
                    />
                </div>
            </div>

            <output className={cx('class-result')}>
                조건부 클래스<code>{itemClass}</code>
                전역 + 로컬<code>{gridClass}</code>
            </output>
        </Form>
    )
}
