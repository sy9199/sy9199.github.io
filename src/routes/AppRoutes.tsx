import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/AppLayout'
import { BenefitPage } from '@/pages/benefits/BenefitPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { TaskPage } from '@/pages/TaskPage'

const GuideRoutes = lazy(() => import('@/guide/GuideRoutes'))

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<TaskPage />} />
        <Route path="benefits" element={<BenefitPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route
        path="/guide/*"
        element={
          <Suspense fallback={<p role="status">가이드를 불러오는 중입니다.</p>}>
            <GuideRoutes />
          </Suspense>
        }
      />
    </Routes>
  )
}
