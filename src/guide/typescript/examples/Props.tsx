import { useState, type ReactNode } from 'react'
import { Button } from 'antd'

type ActionProps = {
  id: number
  children: ReactNode
  disabled?: boolean
  onSelect: (id: number) => void
}

function Action({ id, children, disabled = false, onSelect }: ActionProps) {
  return (
    <Button disabled={disabled} onClick={() => onSelect(id)}>
      {children}
    </Button>
  )
}

export default function Props() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <>
      <Action id={31} onSelect={setSelected}>작업 31 선택</Action>
      <Action id={32} onSelect={setSelected}>작업 32 선택</Action>
      <output>{selected ?? '미선택'}</output>
    </>
  )
}
