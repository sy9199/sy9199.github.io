import { Radio } from 'antd'

export default function Buttons() {
  return (
    <Radio.Group aria-label="조회 기간" name="period" optionType="button" buttonStyle="solid"
      defaultValue="이번 달" options={['오늘', '이번 주', '이번 달']}
      styles={{ itemLabel: { fontWeight: 600 } }} />
  )
}
