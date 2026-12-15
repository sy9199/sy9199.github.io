import { useState } from 'react'
import { Button, Checkbox, Form, Space } from 'antd'

type Values = { confirmed: boolean }

export default function AntForm() {
  const [saved, setSaved] = useState('')
  return (
    <Form<Values> name="sample-confirmed" layout="vertical"
      initialValues={{ confirmed: false }}
      onFinish={values => setSaved(JSON.stringify(values))}
      onReset={() => setSaved('')}>
      <Form.Item name="confirmed" label="공지 확인" valuePropName="checked"
        rules={[{ type: 'enum', enum: [true], message: '공지 확인이 필요합니다.' }]}>
        <Checkbox>공지 내용을 읽었습니다</Checkbox>
      </Form.Item>
      <Space>
        <Button type="primary" htmlType="submit">검사 후 저장</Button>
        <Button htmlType="reset">초기화</Button>
      </Space>
      <output>마지막 저장값 {saved}</output>
    </Form>
  )
}
