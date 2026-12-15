import { useState } from 'react'
import { Button, Form, Input, Space } from 'antd'

type Values = { title: string }

export default function AntForm() {
  const [saved, setSaved] = useState('')
  return (
    <Form<Values> name="sample-title" layout="vertical"
      initialValues={{ title: '' }}
      onFinish={values => setSaved(JSON.stringify(values))}
      onReset={() => setSaved('')}>
      <Form.Item name="title" label="작업 이름"
        rules={[{ required: true, whitespace: true, message: '작업 이름을 입력하세요.' }]}>
        <Input />
      </Form.Item>
      <Space>
        <Button type="primary" htmlType="submit">검사 후 저장</Button>
        <Button htmlType="reset">초기화</Button>
      </Space>
      <output>마지막 저장값 {saved}</output>
    </Form>
  )
}
