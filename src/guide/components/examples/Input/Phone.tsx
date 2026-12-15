import { useState } from 'react'
import { Input } from 'antd'

export default function Phone() {
  const [draft, setDraft] = useState('01012345678')
  const digits = draft.replace(/\D/g, '')
  const valid = /^010\d{8}$/.test(digits) && /^[0-9 -]+$/.test(draft)
  const display = digits.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')

  return (
    <>
      <Input aria-label="010 휴대전화" type="tel" autoComplete="tel-national"
        value={draft} onChange={event => setDraft(event.target.value)}
        onBlur={() => { if (valid) setDraft(display) }}
        aria-invalid={!valid} aria-describedby="phone-result" />
      <output id="phone-result">{valid ? '저장값 ' + digits : '010으로 시작하는 11자리를 입력하세요.'}</output>
    </>
  )
}
