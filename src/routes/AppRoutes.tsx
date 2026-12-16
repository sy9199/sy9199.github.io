import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { workspacePages } from './workspace'

const MarkupRoutes = lazy(() => import('@/markup/MarkupRoutes'))
const GuideRoutes = lazy(() => import('@/guide/GuideRoutes'))

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                {workspacePages.map(({ path, Component }) => (
                    <Route key={path} path={path} element={<Component />} />
                ))}
            </Route>
            <Route path="/markup/*" element={
                <Suspense fallback={<p role="status">마크업을 불러오는 중입니다.</p>}>
                    <MarkupRoutes />
                </Suspense>
            } />
            <Route path="/guide/*" element={
                <Suspense fallback={<p role="status">가이드를 불러오는 중입니다.</p>}>
                    <GuideRoutes />
                </Suspense>
            } />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}
