import { useState } from 'react'
import { Button, Input, Space } from 'antd'
import { Controller, useForm } from 'react-hook-form'

export default function HookForm() {
  const [saved, setSaved] = useState('')
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { title: '' },
  })

  return (
    <form onSubmit={handleSubmit(values => setSaved(JSON.stringify(values)))}>
      <strong>작업 이름</strong>
      <Controller control={control} name="title"
        rules={{ validate: value => value.trim().length > 0 || '작업 이름을 입력하세요.' }}
        render={({ field, fieldState }) => (
          <>
            <Input {...field}
              aria-label="작업 이름" aria-invalid={fieldState.invalid}
              status={fieldState.invalid ? "error" : undefined}
              aria-describedby={fieldState.error ? "field-error" : undefined} />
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
