import { useState } from 'react'
import { Button } from 'antd'
import { useQuery } from '@tanstack/react-query'
import type { AxiosResponse } from 'axios'
import { z } from 'zod'

const schema = z.array(z.object({
  id: z.number(), name: z.string().nullish(),
}))
type Users = z.infer<typeof schema>
type Request = { page: number }
type ResponseBody = Pick<AxiosResponse<unknown>, 'data'>

async function loadUsers(request: Request): Promise<Users> {
  const sample = request.page === 1
    ? '[{"id":1,"name":"민지"},{"id":2}]'
    : '[{"id":"잘못된 값"}]'
  const response: ResponseBody = { data: JSON.parse(sample) }
  const result = schema.safeParse(response.data)
  if (!result.success) throw new Error('응답 형식을 확인하세요.')
  return result.data
}

export default function Api() {
  const [page, setPage] = useState(1)
  const query = useQuery({
    queryKey: ['guide-users', page],
    queryFn: () => loadUsers({ page }),
    retry: false,
    select: users => users.map(user => user.name ?? '이름 없음'),
  })
  return (
    <>
      <Button onClick={() => setPage(page === 1 ? 2 : 1)}>정상 / 잘못된 응답</Button>
      <output>{query.error?.message ?? query.data?.join(', ') ?? '확인 중'}</output>
    </>
  )
}
