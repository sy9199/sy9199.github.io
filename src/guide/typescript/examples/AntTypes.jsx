import { useState } from 'react'
import { Button, Form, Input } from 'antd'

function Title({ onChange, ...rest }) {
  const change = event => onChange?.(event.target.value)
  return <Input {...rest} onChange={change} />
}

export default function AntTypes() {
  const [title, setTitle] = useState('')
  return (
    <Form name="typed" onFinish={values => setTitle(values.title)}>
      <Form.Item name="title" label="작업명" rules={[{ required: true, message: '필수입니다.' }]}>
        <Title allowClear />
      </Form.Item>
      <Button htmlType="submit">저장</Button>
      <output>{title}</output>
    </Form>
  )
}
