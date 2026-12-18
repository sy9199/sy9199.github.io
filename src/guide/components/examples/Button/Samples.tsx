import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import styles from './Samples.module.css'

const variants = {
    primary: '저장',
    secondary: '다운로드',
    neutral: '취소',
    subtle: '미리보기',
    success: '승인',
    warning: '반려',
    danger: '삭제',
    dangerSolid: '삭제 확인',
    text: '상세보기',
}

export default function Samples() {
    return (
        <div className="content-area">
            <div className={styles.scroll}>
                <table aria-label="업무 버튼 유형별 상태">
                    <thead>
                        <tr>
                            <th>유형</th><th>Default</th><th>Hover</th><th>Active</th>
                            <th>Focus-visible</th><th>Disabled</th><th>Loading</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(variants).map(([variant, label]) => (
                            <tr key={variant}>
                                <th scope="row">{variant}</th>
                                <td><Button data-button={variant}>{label}</Button></td>
                                {['hover', 'active', 'focus-visible'].map(state => (
                                    <td key={state}>
                                        <Button data-button={variant} data-preview={state} tabIndex={-1}>
                                            {label}
                                        </Button>
                                    </td>
                                ))}
                                <td><Button data-button={variant} disabled>{label}</Button></td>
                                <td><Button data-button={variant} loading>{label}</Button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <h3>크기와 아이콘</h3>
            {(['small', 'medium', 'large'] as const).map((size, index) => (
                <div key={size} className="button-group">
                    <Button data-button="primary" size={size} icon={<SearchOutlined />}>조회</Button>
                    <Button data-button="subtle" size={size} aria-label="새로고침" icon={<ReloadOutlined />} />
                    <span>{size} · {[28, 32, 40][index]}px</span>
                </div>
            ))}
        </div>
    )
}
