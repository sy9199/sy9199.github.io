import { useState } from 'react'
import { Button, Radio, Space } from 'antd'
import { Controller, useForm } from 'react-hook-form'

export default function HookForm() {
  const [saved, setSaved] = useState('')
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { delivery: '' },
  })

  return (
    <form onSubmit={handleSubmit(values => setSaved(JSON.stringify(values)))}>
      <strong>배송 방식</strong>
      <Controller control={control} name="delivery"
        rules={{ validate: value => value.trim().length > 0 || '배송 방식을 선택하세요.' }}
        render={({ field, fieldState }) => (
          <>
            <Radio.Group {...field}
              aria-label="배송 방식" aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? "field-error" : undefined}
              options={['일반', '특급']} />
            {fieldState.error && <span role="alert" id="field-error">{fieldState.error.message}</span>}
          </>
        )} />
      <Space>
        <Button type="primary" htmlType="submit">제출</Button>
        <Button onClick={() => { reset(); setSaved('') }}>초기화</Button>
      </Space>
      <output>마지막 제출값 {saved}</output>
    </form>
  )
}
