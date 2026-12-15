import { ConfigProvider, Radio } from 'antd'
import styles from './Styling.module.css'

export default function Styling() {
    return (
        <ConfigProvider theme={{
            token: { colorPrimary: '#087765' },
            components: { Radio: { radioSize: 20, dotSize: 10 } },
        }}>
            <div className="form-field">
                <span className="field-label" id="styled-delivery">배송 속도</span>
                <Radio.Group aria-labelledby="styled-delivery" name="styled-delivery" defaultValue="일반"
                    options={['일반', '특급']} classNames={{ item: styles.deliveryOption }}
                    styles={{ itemLabel: { fontWeight: 600 } }} />
            </div>
        </ConfigProvider>
    )
}
