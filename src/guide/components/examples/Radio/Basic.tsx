import { Radio } from 'antd'

export default function Basic() {
  return (
    <>
      <Radio defaultChecked disabled>기본 배송</Radio>
      <Radio.Group name="speed" aria-label="배송 속도" defaultValue="일반"
        options={['일반', '특급', { label: '새벽 (마감)', value: '새벽', disabled: true }]} />
      <Radio.Group name="locked" aria-label="확정 배송" disabled
        defaultValue="당일" options={['당일', '익일']} />
    </>
  )
}
