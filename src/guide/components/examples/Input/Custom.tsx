import { useState } from 'react'
import { FormattedInput, WonInput } from '@/components/common/Input/FormattedInput'

export default function Custom() {
    const [phone, setPhone] = useState('01012345678')
    const [code, setCode] = useState('0012')
    const [amount, setAmount] = useState<string | null>('1250000')
    const invalid = phone !== '' && !/^010\d{8}$/.test(phone)

    return (
        <>
            <div className="form-field">
                <label className="field-label" htmlFor="mobile">휴대전화</label>
                <FormattedInput id="mobile" format="phone" value={phone} onValueChange={setPhone}
                    allowClear autoComplete="tel-national" status={invalid ? 'error' : undefined}
                    aria-invalid={invalid} aria-describedby="mobile-help" />
                <span id="mobile-help">010으로 시작하는 11자리를 입력하세요.</span>
            </div>
            <div className="form-field">
                <label className="field-label" htmlFor="staff-code">사번</label>
                <FormattedInput id="staff-code" format="digits" value={code} onValueChange={setCode} allowClear />
            </div>
            <div className="form-field">
                <label className="field-label" htmlFor="budget">신청 금액 · 잔여 예산 2,000,000원</label>
                <WonInput id="budget" remainingBudget="2000000" value={amount} onChange={setAmount} />
            </div>
            <output>부모 값 · {JSON.stringify({ phone, code, amount })}</output>
        </>
    )
}
