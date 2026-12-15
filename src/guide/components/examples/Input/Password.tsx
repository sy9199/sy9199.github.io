import { Input } from 'antd'

export default function Password() {
  return (
    <Input.Password aria-label="예시 비밀번호" autoComplete="new-password" placeholder="테스트 문자만 입력하세요" />
  )
}
