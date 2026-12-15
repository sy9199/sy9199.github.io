import { useState } from 'react'
import { Button, Select, Space } from 'antd'
import { Controller, useForm } from 'react-hook-form'

export default function HookForm() {
  const [saved, setSaved] = useState('')
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { team: '' },
  })

  return (
    <form onSubmit={handleSubmit(values => setSaved(JSON.stringify(values)))}>
      <strong>담당 팀</strong>
      <Controller control={control} name="team"
        rules={{ validate: value => value.trim().length > 0 || '담당 팀을 선택하세요.' }}
        render={({ field, fieldState }) => (
          <>
            <Select {...field}
              aria-label="담당 팀" aria-invalid={fieldState.invalid}
              status={fieldState.invalid ? "error" : undefined}
              aria-describedby={fieldState.error ? "field-error" : undefined}
              options={[{ value: 'dev', label: '개발팀' }, { value: 'ops', label: '운영팀' }]} />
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
