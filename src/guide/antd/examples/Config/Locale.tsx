import { useState } from 'react'
import { ConfigProvider, Input, Pagination, Switch } from 'antd'
import koKR from 'antd/locale/ko_KR'
import enUS from 'antd/locale/en_US'

export default function Locale() {
  const [korean, setKorean] = useState(true)
  return (
    <>
      <Switch checked={korean} onChange={setKorean} aria-label="한국어 사용"
        checkedChildren="한국어" unCheckedChildren="영어" />
      <ConfigProvider locale={korean ? koKR : enUS} componentSize="large"
        input={{ allowClear: true, variant: 'filled' }}>
        <Input aria-label="지역 설정 적용" defaultValue="큰 입력창" />
        <Input aria-label="개별 설정 적용" size="small" defaultValue="이 필드만 작게" />
        <Pagination total={80} showQuickJumper showSizeChanger={false} />
      </ConfigProvider>
      <Input aria-label="범위 밖" defaultValue="바깥 입력창" />
    </>
  )
}
