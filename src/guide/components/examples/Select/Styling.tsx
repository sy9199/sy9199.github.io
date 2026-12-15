import { ConfigProvider, Select } from 'antd'
import styles from './Styling.module.css'

export default function Styling() {
    return (
        <ConfigProvider theme={{
            token: { colorPrimary: '#087765' },
            components: { Select: { optionSelectedBg: '#dcf6ee', optionSelectedColor: '#075c50' } },
        }}>
            <div className="form-field">
                <label className="field-label" htmlFor="styled-team">담당 팀</label>
                <Select id="styled-team" defaultValue="개발" options={[{ value: '개발' }, { value: '기획' }]}
                    classNames={{ popup: { root: styles.teamPopup } }}
                    styles={{ suffix: { color: '#087765' } }} />
            </div>
        </ConfigProvider>
    )
}
