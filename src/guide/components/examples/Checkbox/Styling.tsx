import { Checkbox, ConfigProvider } from 'antd'
import styles from './Styling.module.css'

export default function Styling() {
    return (
        <ConfigProvider theme={{
            token: { colorPrimary: '#087765' },
            components: { Checkbox: { colorText: '#075c50', borderRadiusSM: 5 } },
        }}>
            <div className="button-group">
                <Checkbox defaultChecked classNames={{ root: styles.noticeOption }}
                    styles={{ label: { fontWeight: 600 } }}>완료 알림 받기</Checkbox>
            </div>
        </ConfigProvider>
    )
}
