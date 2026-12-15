import { useState } from 'react'
import { Button, Checkbox, Space } from 'antd'
import { Controller, useForm } from 'react-hook-form'

export default function HookForm() {
  const [saved, setSaved] = useState('')
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { confirmed: false },
  })

  return (
    <form onSubmit={handleSubmit(values => setSaved(JSON.stringify(values)))}>
      <strong>공지 확인</strong>
      <Controller control={control} name="confirmed"
        rules={{ validate: value => value || '공지 확인이 필요합니다.' }}
        render={({ field, fieldState }) => (
          <>
            <Checkbox checked={field.value} onChange={event => field.onChange(event.target.checked)}
              onBlur={field.onBlur} ref={field.ref}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? "field-error" : undefined}
            >공지 내용을 읽었습니다</Checkbox>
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
