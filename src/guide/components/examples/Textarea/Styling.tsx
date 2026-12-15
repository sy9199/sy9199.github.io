import { ConfigProvider, Input } from 'antd'
import styles from './Styling.module.css'

export default function Styling() {
    return (
        <ConfigProvider theme={{
            token: { colorPrimary: '#087765' },
            components: { Input: { activeBorderColor: '#087765', inputFontSize: 16 } },
        }}>
            <div className="form-field">
                <label className="field-label" htmlFor="styled-memo">업무 메모</label>
                <Input.TextArea id="styled-memo" rows={3} defaultValue="두 줄 이상 작성해 보세요."
                    classNames={{ textarea: styles.memoText }}
                    styles={{ textarea: { resize: 'vertical' } }} />
            </div>
        </ConfigProvider>
    )
}
