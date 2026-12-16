import { Input, Table, Typography } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useTabState } from '@/components/layout/useTabState'
import { plans } from './evaluations'

export function PlanPage() {
    const [keyword, setKeyword] = useTabState('keyword', '')
    const results = plans.filter(plan => (plan.number + plan.company).includes(keyword.trim()))

    return (
        <div className="list-page">
            <div className="page-heading">
                <Typography.Title className="page-title" level={1}>플랜 조회</Typography.Title>
            </div>
            <div className="search-area" role="search">
                <div className="form-field">
                    <label className="field-label" htmlFor="plan-search">플랜번호 또는 플랜명</label>
                    <Input id="plan-search" value={keyword} onChange={event => setKeyword(event.target.value)}
                        allowClear prefix={<SearchOutlined />} placeholder="검색어를 입력하세요" />
                </div>
            </div>
            <output>총 {results.length}건</output>
            <Table className="fill-table" rowKey="number" dataSource={results}
                pagination={false} scroll={{ x: 460, y: '100%' }}
                columns={[
                    { title: '플랜번호', dataIndex: 'number', width: 180 },
                    { title: '플랜명', dataIndex: 'company' },
                ]} />
        </div>
    )
}
