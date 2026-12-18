import { useTabState } from '@/components/layout/useTabState'
import { ReloadOutlined, SearchOutlined, UserAddOutlined } from '@ant-design/icons'
import { Avatar, Badge, Button, Input, Select, Table, Typography, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import { bindClassNames } from '@/utils/classNames'
import { useMembers, type Member } from './members'
import styles from './Member.module.css'

const cx = bindClassNames(styles)

const columns: TableColumnsType<Member> = [
    {
        title: '이름',
        dataIndex: 'name',
        sorter: (a, b) => a.name.localeCompare(b.name, 'ko'),
        render: (_, member) => (
            <div className={cx('identity')}>
                <Avatar aria-hidden="true" className={cx('avatar', { dormant: member.status === '휴면' })}>
                    {member.name.slice(0, 1)}
                </Avatar>
                <strong>{member.name}</strong>
            </div>
        ),
    },
    { title: '이메일', dataIndex: 'email', width: '30%' },
    {
        title: '휴대전화',
        dataIndex: 'phone',
        width: 160,
        render: (_, member) => member.phone.replace(/^(010)(\d{4})(\d{4})$/, '$1-$2-$3'),
    },
    {
        title: '회원 상태',
        dataIndex: 'status',
        width: 100,
        align: 'center',
        render: (_, member) => <Badge status={member.status === '활동' ? 'success' : 'default'} text={member.status} />,
    },
    {
        title: '가입일',
        dataIndex: 'joinedAt',
        width: 138,
        sorter: (a, b) => a.joinedAt.localeCompare(b.joinedAt),
        render: (_, member) => dayjs(member.joinedAt).format('YYYY.MM.DD'),
    },
]

export function MemberListPage() {
    const navigate = useNavigate()
    const { members } = useMembers()
    const [keyword, setKeyword] = useTabState('keyword', '')
    const [status, setStatus] = useTabState<Member['status'] | ''>('status', '')
    const [query, setQuery] = useTabState('query', { keyword: '', status: '' })
    const [page, setPage] = useTabState('page', 1)
    const results = members.filter(member =>
        (!query.status || member.status === query.status)
        && (member.name.toLowerCase().includes(query.keyword) || member.email.includes(query.keyword)))

    return (
        <div className="content-area list-page">
            <div className="page-heading">
                <Typography.Title level={1} className="page-title">회원 목록</Typography.Title>
                <Button data-button="primary" type="primary" icon={<UserAddOutlined />} onClick={() => navigate('/members/signup')}>
                    회원가입
                </Button>
            </div>

            <form className={cx('search-area search')} role="search" aria-label="회원 검색"
                onSubmit={event => {
                    event.preventDefault()
                    setQuery({ keyword: keyword.trim().toLowerCase(), status })
                    setPage(1)
                }}
                onReset={() => {
                    setKeyword('')
                    setStatus('')
                    setQuery({ keyword: '', status: '' })
                    setPage(1)
                }}>
                <div className={cx('form-field keyword')}>
                    <label className="field-label" htmlFor="member-keyword">검색어</label>
                    <Input id="member-keyword" placeholder="이름 또는 이메일" allowClear
                        value={keyword} onChange={event => setKeyword(event.target.value)} />
                </div>
                <div className="form-field">
                    <label className="field-label" htmlFor="member-status">회원 상태</label>
                    <Select id="member-status" value={status} onChange={setStatus}
                        options={[
                            { value: '', label: '전체' },
                            { value: '활동', label: '활동' },
                            { value: '휴면', label: '휴면' },
                        ]} />
                </div>
                <div className="button-group">
                    <Button data-button="neutral" htmlType="reset" icon={<ReloadOutlined />}>초기화</Button>
                    <Button data-button="primary" type="primary" htmlType="submit" icon={<SearchOutlined />}>조회</Button>
                </div>
            </form>

            <div className="table-toolbar">
                <output>총 <strong className={cx('count')}>{results.length}</strong>명</output>
                <Typography.Text type="secondary">새로고침하면 샘플 회원만 남습니다.</Typography.Text>
            </div>
            <Table<Member> className="fill-table"
                rowKey="email"
                columns={columns}
                dataSource={results}
                scroll={{ x: 800, y: '100%' }}
                tableLayout="fixed"
                pagination={{ current: page, pageSize: 8, showSizeChanger: false, onChange: setPage }}
                locale={{ emptyText: '검색 조건에 맞는 회원이 없습니다.' }}
            />
        </div>
    )
}
