import { useState } from 'react'
import { Button } from 'antd'

interface Person {
  readonly id: number
  name: string
}

type Role = '작성자' | '검토자'
type Member = Person & { role: Role }

export default function Contracts() {
  const [member, setMember] = useState<Member>({
    id: 1, name: '윤서', role: '작성자',
  })
  return (
    <>
      <Button onClick={() => setMember({
        ...member, role: member.role === '작성자' ? '검토자' : '작성자',
      })}>역할 변경</Button>
      <output>{member.name} · {member.role}</output>
    </>
  )
}
