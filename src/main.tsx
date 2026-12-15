import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import koKR from 'antd/locale/ko_KR'
import 'dayjs/locale/ko'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@/styles/reset.css'
import '@/styles/variables.css'
import '@/styles/global.css'
import '@/styles/layout.css'
import '@/styles/common.css'
import '@/styles/antd.css'
import AppRoutes from '@/routes/AppRoutes'

const queryClient = new QueryClient()
const root = document.getElementById('root')

if (!root) {
    throw new Error('앱을 표시할 요소를 찾을 수 없습니다.')
}

createRoot(root).render(
    <StrictMode>
        <ConfigProvider
            locale={koKR}
            theme={{
                token: {
                    colorPrimary: '#2858c5',
                    borderRadius: 8,
                },
            }}
        >
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </QueryClientProvider>
        </ConfigProvider>
    </StrictMode>,
)
