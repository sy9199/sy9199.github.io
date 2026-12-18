import type { ThemeConfig } from 'antd'

// 업무 화면과 개발 가이드에서 함께 사용하는 Ant Design 기본값
export const antdTheme: ThemeConfig = {
    token: {
        colorPrimary: '#f58220',
        colorPrimaryText: '#994000',
        colorPrimaryTextHover: '#803500',
        colorPrimaryTextActive: '#682b00',
        colorLink: '#994000',
        colorLinkHover: '#803500',
        colorLinkActive: '#682b00',
        colorText: '#23324b',
        colorBorder: '#d8d6d2',
        borderRadius: 4,
        controlHeight: 36,
        fontSize: 14,
    },
    components: {
        Button: {
            primaryShadow: 'none',
            primaryColor: '#321a09',
            colorPrimaryHover: '#ff9c45',
            colorPrimaryActive: '#e87516',
            defaultHoverColor: '#994000',
            defaultActiveColor: '#803500',
        },
        Tabs: {
            itemSelectedColor: '#994000',
            itemHoverColor: '#803500',
            itemActiveColor: '#682b00',
        },
        Pagination: {
            colorPrimary: '#994000',
            colorPrimaryHover: '#803500',
        },
        Table: {
            headerBg: '#f6f5f3',
            headerColor: '#36455d',
            headerBorderRadius: 0,
        },
    },
}
