import { useState } from 'react'
import { Button, Form, Input, Space } from 'antd'

type Values = { reason: string }

export default function AntForm() {
  const [saved, setSaved] = useState('')
  return (
    <Form<Values> name="sample-reason" layout="vertical"
      initialValues={{ reason: '' }}
      onFinish={values => setSaved(JSON.stringify(values))}
      onReset={() => setSaved('')}>
      <Form.Item name="reason" label="변경 사유"
        rules={[{ required: true, whitespace: true, message: '변경 사유를 입력하세요.' }]}>
        <Input.TextArea rows={3} />
      </Form.Item>
      <Space>
        <Button type="primary" htmlType="submit">검사 후 저장</Button>
        <Button htmlType="reset">초기화</Button>
      </Space>
      <output>마지막 저장값 {saved}</output>
    </Form>
  )
}
