import { useState } from 'react'
import { Button, Form, Input } from 'antd'
import type { CheckboxChangeEvent, InputProps, RadioChangeEvent, SelectProps } from 'antd'

type TitleProps = Omit<InputProps, 'onChange'> & {
  onChange?: (title: string) => void
}
type Values = { title: string }
export type List = SelectProps<number>['options']
export type RadioHandler = (event: RadioChangeEvent) => void
export type CheckHandler = (event: CheckboxChangeEvent) => void

function Title({ onChange, ...rest }: TitleProps) {
  const change: InputProps['onChange'] = event => onChange?.(event.target.value)
  return <Input {...rest} onChange={change} />
}

export default function AntTypes() {
  const [title, setTitle] = useState('')
  return (
    <Form<Values> name="typed" onFinish={values => setTitle(values.title)}>
      <Form.Item name="title" label="작업명" rules={[{ required: true, message: '필수입니다.' }]}>
        <Title allowClear />
      </Form.Item>
      <Button htmlType="submit">저장</Button>
      <output>{title}</output>
    </Form>
  )
}
