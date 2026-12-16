import type { ThemeConfig } from 'antd'

// 업무 화면과 개발 가이드에서 함께 사용하는 Ant Design 기본값
export const antdTheme: ThemeConfig = {
    token: {
        colorPrimary: '#2059c7',
        colorText: '#23324b',
        colorBorder: '#ced7e4',
        borderRadius: 4,
        controlHeight: 36,
        fontSize: 14,
    },
    components: {
        Button: {
            primaryShadow: 'none',
        },
        Table: {
            headerBg: '#f1f4f8',
            headerColor: '#36455d',
            headerBorderRadius: 0,
        },
    },
}
