import { Button, Input, Select, Table, Typography } from 'antd'
import { useId, useState } from 'react'

const tasks = [
    { id: 1, title: '급여 등록', status: '진행 중' },
    { id: 2, title: '작업 목록 검토', status: '완료' },
    { id: 3, title: '급여 수정', status: '대기' },
]

export default function Dashboard() {
    const id = useId()
    const [keyword, setKeyword] = useState('')
    const [status, setStatus] = useState('')
    const [results, setResults] = useState(tasks)
    const [sorted, setSorted] = useState(false)

    function search() {
        setResults(tasks.filter(task =>
            task.title.includes(keyword.trim()) && (!status || task.status === status)))
    }

    function reset() {
        setKeyword('')
        setStatus('')
        setResults(tasks)
        setSorted(false)
    }

    return (
        <div className="content-area list-page">
            <div className="page-heading">
                <Typography.Title level={4} className="page-title">작업 조회</Typography.Title>
            </div>

            <form className="search-area" role="search" aria-label="작업 검색"
                onSubmit={event => {
                    event.preventDefault()
                    search()
                }}>
                <div className="form-field">
                    <label className="field-label" htmlFor={id + '-keyword'}>작업 이름</label>
                    <Input id={id + '-keyword'} value={keyword} allowClear
                        onChange={event => setKeyword(event.target.value)} />
                </div>
                <div className="form-field">
                    <label className="field-label" htmlFor={id + '-status'}>진행 상태</label>
                    <Select id={id + '-status'} value={status} onChange={setStatus}
                        options={[
                            { value: '', label: '전체' },
                            { value: '대기', label: '대기' },
                            { value: '진행 중', label: '진행 중' },
                            { value: '완료', label: '완료' },
                        ]} />
                </div>
                <div className="button-group">
                    <Button data-button="neutral" htmlType="button" onClick={reset}>초기화</Button>
                    <Button data-button="primary" type="primary" htmlType="submit">조회</Button>
                </div>
            </form>

            <div className="table-toolbar">
                <output>총 {results.length}건</output>
                <div className="button-group">
                    <Button data-button="subtle" onClick={() => setSorted(!sorted)}>
                        {sorted ? '기본 순서로 복원' : '이름순 정렬'}
                    </Button>
                </div>
            </div>
            <Table
                rowKey="id"
                pagination={false}
                className="fill-table"
                scroll={{ x: 280, y: '100%' }}
                columns={[
                    { title: '작업 이름', dataIndex: 'title' },
                    { title: '진행 상태', dataIndex: 'status', width: 120 },
                ]}
                dataSource={sorted
                    ? [...results].sort((a, b) => a.title.localeCompare(b.title, 'ko'))
                    : results}
            />
        </div>
    )
}
