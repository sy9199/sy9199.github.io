import { AppstoreOutlined } from '@ant-design/icons'
import { Link, Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <>
      <header className="site-header">
        <div className="page-width">
          <Link className="brand" to="/">
            <span className="brand-icon"><AppstoreOutlined /></span>
            작업 보드
          </Link>
        </div>
      </header>
      <main className="page-width page-content">
        <Outlet />
      </main>
    </>
  )
}
