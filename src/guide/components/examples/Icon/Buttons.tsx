import { ReloadOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useState } from 'react'
import { Icon } from '@/components/common/Icon/Icon'

export default function Buttons() {
    const [visible, setVisible] = useState(true)

    return (
        <>
            <div className="button-group">
                <Button type="primary" icon={<Icon name="search" />} onClick={() => setVisible(true)}>
                    조회
                </Button>
                <Button aria-label="조회 결과 닫기" icon={<Icon name="close" />}
                    disabled={!visible} onClick={() => setVisible(false)} />
                <Button icon={<ReloadOutlined />} onClick={() => setVisible(true)}>초기화</Button>
            </div>
            <output>{visible ? '조회 결과 3건' : '조회 결과를 닫았습니다.'}</output>
        </>
    )
}
