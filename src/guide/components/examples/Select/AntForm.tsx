import { useState } from 'react'
import { Button, Form, Select, Space } from 'antd'

type Values = { team?: string }

export default function AntForm() {
  const [saved, setSaved] = useState('')
  return (
    <Form<Values> name="sample-team" layout="vertical"
      initialValues={{ team: undefined }}
      onFinish={values => setSaved(JSON.stringify(values))}
      onReset={() => setSaved('')}>
      <Form.Item name="team" label="담당 팀"
        rules={[{ required: true, whitespace: true, message: '담당 팀을 선택하세요.' }]}>
        <Select options={[{ value: 'dev', label: '개발팀' }, { value: 'ops', label: '운영팀' }]} />
      </Form.Item>
      <Space>
        <Button type="primary" htmlType="submit">검사 후 저장</Button>
        <Button htmlType="reset">초기화</Button>
      </Space>
      <output>마지막 저장값 {saved}</output>
    </Form>
  )
}
