import { Result } from 'antd'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <Result
      status="404"
      title="페이지를 찾을 수 없습니다"
      extra={<Link to="/">작업 보드로 돌아가기</Link>}
    />
  )
}
