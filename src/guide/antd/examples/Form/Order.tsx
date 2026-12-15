import { useState } from 'react'
import { Button, Form, Input, Space } from 'antd'

type Order = { buyer: string, items: string[] }

export default function OrderForm() {
  const [form] = Form.useForm<Order>()
  const [result, setResult] = useState('')
  const buyer = Form.useWatch('buyer', form)
  return (
    <Form form={form} name="order" layout="vertical"
      initialValues={{ buyer: '김하늘', items: ['노트'] }}
      onFinish={values => setResult(JSON.stringify(values))}>
      <Form.Item name="buyer" label="구매자"
        rules={[{ required: true, whitespace: true, message: '구매자를 입력하세요.' }]}>
        <Input allowClear />
      </Form.Item>
      <Form.List name="items">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name }) => (
              <div key={key}>
                <Form.Item name={name} label={'상품 ' + (name + 1)}
                  rules={[{ required: true, whitespace: true, message: '상품명이 필요합니다.' }]}>
                  <Input />
                </Form.Item>
                <Button disabled={fields.length === 1} onClick={() => remove(name)}>
                  상품 {name + 1} 삭제
                </Button>
              </div>
            ))}
            <Button onClick={() => add('')}>상품 추가</Button>
          </>
        )}
      </Form.List>
      <Space wrap>
        <Button onClick={() => form.setFieldsValue({ buyer: '박가을' })}>구매자 변경</Button>
        <Button onClick={() => { form.resetFields(); setResult('') }}>초기화</Button>
        <Button type="primary" htmlType="submit">저장</Button>
      </Space>
      <output>현재 구매자 {buyer} · 마지막 저장 {result}</output>
    </Form>
  )
}
