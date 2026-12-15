import { useState } from 'react'
import { Button, Form, Radio, Space } from 'antd'

type Values = { delivery: string }

export default function AntForm() {
  const [saved, setSaved] = useState('')
  return (
    <Form<Values> name="sample-delivery" layout="vertical"
      initialValues={{ delivery: '' }}
      onFinish={values => setSaved(JSON.stringify(values))}
      onReset={() => setSaved('')}>
      <Form.Item name="delivery" label="배송 방식"
        rules={[{ required: true, whitespace: true, message: '배송 방식을 선택하세요.' }]}>
        <Radio.Group aria-label="배송 방식" options={['일반', '특급']} />
      </Form.Item>
      <Space>
        <Button type="primary" htmlType="submit">검사 후 저장</Button>
        <Button htmlType="reset">초기화</Button>
      </Space>
      <output>마지막 저장값 {saved}</output>
    </Form>
  )
}
