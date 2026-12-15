import { ConfigProvider, Input } from 'antd'
import styles from './Styling.module.css'

export default function Styling() {
    return (
        <ConfigProvider theme={{
            token: { colorPrimary: '#087765' },
            components: { Input: { activeBorderColor: '#087765', paddingBlock: 8 } },
        }}>
            <div className="form-field">
                <label className="field-label" htmlFor="styled-item">품목 코드</label>
                <Input id="styled-item" prefix="SKU" defaultValue="A-123"
                    classNames={{ input: styles.itemCode }}
                    styles={{ prefix: { color: '#087765', fontWeight: 700 } }} />
            </div>
        </ConfigProvider>
    )
}
