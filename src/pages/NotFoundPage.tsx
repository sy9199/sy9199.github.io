import { Result } from 'antd'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <>
      <title>페이지를 찾을 수 없습니다</title>
      <Result
        status="404"
        title="페이지를 찾을 수 없습니다"
        extra={<Link to="/">홈으로 돌아가기</Link>}
      />
    </>
  )
}
