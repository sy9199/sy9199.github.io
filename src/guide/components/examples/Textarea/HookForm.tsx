import { useState } from 'react'
import { Button, Input, Space } from 'antd'
import { Controller, useForm } from 'react-hook-form'

export default function HookForm() {
  const [saved, setSaved] = useState('')
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { reason: '' },
  })

  return (
    <form onSubmit={handleSubmit(values => setSaved(JSON.stringify(values)))}>
      <strong>변경 사유</strong>
      <Controller control={control} name="reason"
        rules={{ validate: value => value.trim().length > 0 || '변경 사유를 입력하세요.' }}
        render={({ field, fieldState }) => (
          <>
            <Input.TextArea {...field}
              aria-label="변경 사유" aria-invalid={fieldState.invalid}
              status={fieldState.invalid ? "error" : undefined}
              aria-describedby={fieldState.error ? "field-error" : undefined}
              rows={3} />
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
