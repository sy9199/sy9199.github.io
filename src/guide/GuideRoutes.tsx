import { Link, Route, Routes } from 'react-router-dom'
import { pages } from './catalog'
import { GuideHome } from './GuideHome'
import { GuideLayout } from './layouts/GuideLayout'

export default function GuideRoutes() {
  return (
    <Routes>
      <Route element={<GuideLayout />}>
        <Route index element={<GuideHome />} />
        {pages.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="*" element={<article><h1>가이드를 찾을 수 없습니다</h1><Link to="/guide">가이드 홈</Link></article>} />
      </Route>
    </Routes>
  )
}
