import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import koKR from 'antd/locale/ko_KR'
import 'antd/dist/reset.css'
import 'dayjs/locale/ko'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/AppLayout'
import { TaskPage } from '@/pages/TaskPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import '@/styles/global.css'

const queryClient = new QueryClient()
const root = document.getElementById('root')

if (!root) {
  throw new Error('앱을 표시할 요소를 찾을 수 없습니다.')
}

createRoot(root).render(
  <StrictMode>
    <ConfigProvider locale={koKR} theme={{ token: { colorPrimary: '#2858c5', borderRadius: 8 } }}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<TaskPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ConfigProvider>
  </StrictMode>,
)
