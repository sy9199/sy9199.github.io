import { useState } from 'react'
import { Button } from 'antd'
import { LimitedTextarea } from '@/components/common/Textarea/LimitedTextarea'

export default function Custom() {
    const [memo, setMemo] = useState('검토 완료 👍🏻')

    return (
        <>
            <div className="form-field">
                <label className="field-label" htmlFor="request-note">요청 사유</label>
                <LimitedTextarea id="request-note" value={memo} onChange={event => setMemo(event.target.value)}
                    limit={20} rows={3} allowClear description="개인정보를 제외하고 20자 이내로 작성하세요." />
            </div>
            <output>부모 값 · {memo || '미입력'}</output>
            <Button onClick={() => setMemo('')}>내용 지우기</Button>
        </>
    )
}
