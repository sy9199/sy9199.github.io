import { useState } from 'react'
import { Button, Input, Space } from 'antd'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  title: z.string().trim().min(2, '두 글자 이상 입력하세요.').max(30, '30자까지 입력할 수 있습니다.'),
})
type Task = z.infer<typeof schema>

export default function TaskForm() {
  const { control, handleSubmit, reset } = useForm<Task>({
    defaultValues: { title: '' },
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })
  const [saved, setSaved] = useState('')

  return (
    <form onSubmit={handleSubmit(values => setSaved(values.title))}>
      <label htmlFor="task-input">작업 이름</label>
      <Controller name="title" control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <Input {...field} id="task-input" status={error ? 'error' : undefined}
              aria-invalid={!!error} aria-describedby={error ? 'task-error' : undefined} />
            {error && <span id="task-error" role="alert">{error.message}</span>}
          </>
        )} />
      <Space>
        <Button type="primary" htmlType="submit">저장</Button>
        <Button onClick={() => { reset(); setSaved('') }}>초기화</Button>
      </Space>
      <output>마지막 저장값 {saved}</output>
    </form>
  )
}
