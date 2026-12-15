import { useId, useState } from 'react'
import { Button } from 'antd'
import { ConsentCheckbox } from '@/components/common/Checkbox/ConsentCheckbox'

export default function Custom() {
    const [reviewed, setReviewed] = useState(false)
    const [agreed, setAgreed] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const error = submitted && !agreed
    const errorId = useId()

    return (
        <form onSubmit={event => {
            event.preventDefault()
            setSubmitted(true)
        }}>
            <span>신청을 완료하면 담당자에게 신청 내용이 전달됩니다.</span>
            <Button htmlType="button" disabled={reviewed} onClick={() => setReviewed(true)}>
                안내 내용 확인
            </Button>
            <ConsentCheckbox
                requiredMark
                canAgree={reviewed}
                description={reviewed ? '신청하려면 동의해 주세요.' : '먼저 안내 내용 확인 버튼을 누르세요.'}
                checked={agreed}
                aria-required="true"
                aria-invalid={error}
                aria-describedby={error ? errorId : undefined}
                onChange={event => {
                    setAgreed(event.target.checked)
                    setSubmitted(false)
                }}
            >
                신청 내용 전달에 동의합니다
            </ConsentCheckbox>
            {error && <span id={errorId} role="alert">필수 동의를 확인하세요.</span>}
            <div className="button-group">
                <Button type="primary" htmlType="submit">신청</Button>
                <Button htmlType="button" onClick={() => {
                    setReviewed(false)
                    setAgreed(false)
                    setSubmitted(false)
                }}>초기화</Button>
            </div>
            <output>{submitted && agreed ? '신청 완료' : '동의 여부 · ' + (agreed ? '동의' : '미동의')}</output>
        </form>
    )
}
