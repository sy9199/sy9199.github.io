import { Input } from 'antd'

export default function States() {
  return (
    <>
      <Input.TextArea aria-label="잠긴 메모" disabled defaultValue="수정 불가" />
      <Input.TextArea aria-label="공개 메모" readOnly defaultValue="복사 가능" />
      <Input.TextArea aria-label="고정 크기" variant="filled" rows={3}
        placeholder="드래그로 크기를 바꿀 수 없습니다"
        styles={{ textarea: { resize: 'none', lineHeight: 2 } }} />
    </>
  )
}
