import { useState } from 'react'
import { Input } from 'antd'

export default function Search() {
  const [term, setTerm] = useState('')
  return (
    <>
      <Input.Search aria-label="작업 검색" enterButton="검색" allowClear onSearch={setTerm} />
      <output>검색어 {term}</output>
    </>
  )
}
