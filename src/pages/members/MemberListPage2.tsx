import { useTabState } from '@/components/layout/useTabState'
import { ReloadOutlined, SearchOutlined, UserAddOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { Avatar, Badge, Button, Input, Select, Table, Typography, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import { bindClassNames } from '@/utils/classNames'
import styles from './Member.module.css'

const cx = bindClassNames(styles)

// 1. 표의 한 행에 필요한 항목과 회원 상태를 정의한다.
type Member = {
    name: string
    email: string
    phone: string
    status: '활동' | '휴면'
    joinedAt: string
}

// 2. 처음 목록을 열 때 표시할 샘플 데이터다.
const sampleMembers: Member[] = [
    { name: '김민지', email: 'minji@example.com', phone: '01000000001', status: '활동', joinedAt: '2026-12-14' },
    { name: '이서준', email: 'seojun@example.com', phone: '01000000002', status: '활동', joinedAt: '2026-12-12' },
    { name: '박지우', email: 'jiwoo@example.com', phone: '01000000003', status: '휴면', joinedAt: '2026-12-08' },
    { name: '최현우', email: 'hyunwoo@example.com', phone: '01000000004', status: '활동', joinedAt: '2026-12-06' },
    { name: '정수빈', email: 'subin@example.com', phone: '01000000005', status: '활동', joinedAt: '2026-12-03' },
    { name: '한도윤', email: 'doyun@example.com', phone: '01000000006', status: '휴면', joinedAt: '2026-11-27' },
    { name: '윤서아', email: 'seoa@example.com', phone: '01000000007', status: '활동', joinedAt: '2026-11-25' },
    { name: '강유진', email: 'yujin@example.com', phone: '01000000008', status: '활동', joinedAt: '2026-11-22' },
    { name: '임지호', email: 'jiho@example.com', phone: '01000000009', status: '휴면', joinedAt: '2026-11-18' },
    { name: '조예린', email: 'yerin@example.com', phone: '01000000010', status: '활동', joinedAt: '2026-11-12' },
    { name: '오시우', email: 'siwoo@example.com', phone: '01000000011', status: '활동', joinedAt: '2026-11-04' },
    { name: '신하은', email: 'haeun@example.com', phone: '01000000012', status: '휴면', joinedAt: '2026-10-31' },
]

// 3. Member 타입을 지정하면 render와 sorter에서 회원 속성을 자동 완성할 수 있다.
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

// 4. 회원 조회, 검색 조건, 페이지 번호와 화면을 한 곳에서 관리한다.
export function MemberListPage2() {
    const navigate = useNavigate()
    // 회원가입과 같은 캐시 키를 사용해 새 회원을 두 목록에서 함께 표시한다.
    const { data: members } = useQuery({
        queryKey: ['members'],
        queryFn: () => sampleMembers,
        initialData: sampleMembers,
        staleTime: Infinity,
        gcTime: Infinity,
    })

    const [keyword, setKeyword] = useTabState('keyword', '')
    const [status, setStatus] = useTabState<Member['status'] | ''>('status', '')
    // 조회를 눌렀을 때만 입력 중인 조건을 목록에 반영한다.
    const [query, setQuery] = useTabState('query', { keyword: '', status: '' })
    const [page, setPage] = useTabState('page', 1)
    const results = members.filter(member =>
        (!query.status || member.status === query.status)
        && (member.name.toLowerCase().includes(query.keyword) || member.email.includes(query.keyword)))

    return (
        <div className="content-area list-page">
            <div className="page-heading">
                <Typography.Title level={1} className="page-title">회원 목록 2</Typography.Title>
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
