import { Input } from 'antd'

export default function Auto() {
  return (
    <>
      <Input.TextArea aria-label="자유 입력" autoSize placeholder="내용에 따라 늘어납니다" />
      <Input.TextArea aria-label="검토 의견" autoSize={{ minRows: 2, maxRows: 5 }}
        maxLength={100} showCount placeholder="2~5줄, 최대 100자" />
    </>
  )
}
