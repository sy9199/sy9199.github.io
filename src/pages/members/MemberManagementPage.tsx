import { useTabState } from '@/components/layout/useTabState'
import { CheckCircleOutlined, CheckSquareOutlined, ReloadOutlined, SearchOutlined, SettingOutlined } from '@ant-design/icons'
import {
    Avatar, Badge, Button, ConfigProvider, Dropdown, Form, Input, Segmented, Select, Space, Table, Tabs, Typography,
    type TableColumnsType, type TableProps,
} from 'antd'
import dayjs from 'dayjs'
import { type Key } from 'react'
import { bindClassNames } from '@/utils/classNames'
import { useMembers, type Member } from './members'
import proTableSource from './MemberProTable.tsx.txt?raw'
import styles from './Member.module.css'

const cx = bindClassNames(styles)
const phoneWidth = 166
const dateWidth = 142

// Table과 ProTable의 선택 열에서 지원하는 두 가지 방식만 허용한다.
type SelectionMode = 'checkbox' | 'radio'

// 조회 버튼으로 확정한 조건만 표에 적용한다.
type MemberSearch = { keyword?: string, status?: Member['status'] }

function MemberTable({ withSearch = false }: { withSearch?: boolean }) {
    const prefix = withSearch ? 'search-' : 'basic-'
    const { members } = useMembers()
    const [mode, setMode] = useTabState<SelectionMode>(prefix + 'mode', 'checkbox')
    const [selectedKeys, setSelectedKeys] = useTabState<Key[]>(prefix + 'keys', [])
    const [visibleColumns, setVisibleColumns] = useTabState(prefix + 'columns', ['phone', 'joinedAt'])
    const [query, setQuery] = useTabState<MemberSearch>(prefix + 'query', {})
    const [page, setPage] = useTabState(prefix + 'page', 1)
    const [draft, setDraft] = useTabState<MemberSearch>(prefix + 'draft', {})
    const [filter, setFilter] = useTabState<Member['status'] | null>(prefix + 'status', null)
    const showPhone = visibleColumns.includes('phone')
    const showDate = visibleColumns.includes('joinedAt')

    function search(values: MemberSearch) {
        setQuery(values)
        setSelectedKeys([])
        setPage(1)
    }

    const keyword = query.keyword?.trim().toLowerCase() ?? ''
    const results = members.filter(member =>
        (!query.status || query.status === member.status)
        && (member.name.toLowerCase().includes(keyword) || member.email.includes(keyword)))

    const columns: TableColumnsType<Member> = [
        {
            title: '회원',
            dataIndex: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name, 'ko'),
            render: (_, member) => (
                <div className={cx('identity')}>
                    <Avatar aria-hidden="true" className={cx('avatar', { dormant: member.status === '휴면' })}>
                        {member.name.slice(0, 1)}
                    </Avatar>
                    <div>
                        <strong>{member.name}</strong>
                        <div className={cx('email')}>{member.email}</div>
                    </div>
                </div>
            ),
        },
        {
            title: '회원 상태',
            dataIndex: 'status',
            width: 132,
            filters: withSearch ? undefined : [{ text: '활동', value: '활동' }, { text: '휴면', value: '휴면' }],
            filterMultiple: false,
            filteredValue: !withSearch && filter ? [filter] : null,
            onFilter: (status, member) => member.status === status,
            render: (_, member) => <Badge status={member.status === '활동' ? 'success' : 'default'} text={member.status} />,
        },
        {
            title: '휴대전화',
            dataIndex: 'phone',
            hidden: !showPhone,
            width: phoneWidth,
            render: (_, member) => member.phone.replace(/^(010)(\d{4})(\d{4})$/, '$1-$2-$3'),
        },
        {
            title: '가입일',
            dataIndex: 'joinedAt',
            hidden: !showDate,
            width: dateWidth,
            sorter: (a, b) => a.joinedAt.localeCompare(b.joinedAt),
            render: (_, member) => dayjs(member.joinedAt).format('YYYY.MM.DD'),
        },
    ]

    // 페이지를 넘겨도 이메일로 같은 회원을 식별한다. 필터가 바뀌면 숨겨진 행의 선택을 해제한다.
    const rowSelection: TableProps<Member>['rowSelection'] = {
        type: mode,
        fixed: true,
        columnWidth: 52,
        selectedRowKeys: selectedKeys,
        onChange: setSelectedKeys,
        getTitleCheckboxProps: () => ({ 'aria-label': '현재 페이지 회원 전체 선택' }),
        getCheckboxProps: member => ({
            name: 'selected-member',
            'aria-label': member.name + ' (' + member.email + ') 선택',
        }),
    }

    return (
        <div className="content-area list-page">
            {withSearch && (
                <ConfigProvider theme={{ components: { Form: { itemMarginBottom: 0 } } }}>
                    <Form<MemberSearch> className={cx('search-area search')} layout="vertical" name="member-search"
                        role="search" aria-label="회원 검색" onFinish={search}
                        initialValues={{ keyword: '', status: undefined }}
                        fields={[{ name: 'keyword', value: draft.keyword ?? '' }, { name: 'status', value: draft.status }]}
                        onValuesChange={(_, values) => setDraft(values)}
                        onReset={() => {
                            setDraft({})
                            search({})
                        }}>
                        <Form.Item className={cx('form-field keyword')} label="검색어" name="keyword">
                            <Input placeholder="이름 또는 이메일" allowClear />
                        </Form.Item>
                        <Form.Item className="form-field" label="회원 상태" name="status">
                            <Select placeholder="전체" allowClear options={[
                                { label: '활동', value: '활동' },
                                { label: '휴면', value: '휴면' },
                            ]} />
                        </Form.Item>
                        <div className="button-group">
                            <Button data-button="neutral" htmlType="reset" icon={<ReloadOutlined />}>초기화</Button>
                            <Button data-button="primary" htmlType="submit" type="primary" icon={<SearchOutlined />}>조회</Button>
                        </div>
                    </Form>
                </ConfigProvider>
            )}
            <div className="table-toolbar">
                <Space>
                    <output>선택한 회원 <strong className={cx('count')}>{selectedKeys.length}</strong>명</output>
                    <Button data-button="text" disabled={!selectedKeys.length} onClick={() => setSelectedKeys([])}>선택 해제</Button>
                </Space>
                <div className="button-group">
                    <Segmented<SelectionMode>
                        aria-label="행 선택 방식"
                        name="selection-mode"
                        value={mode}
                        options={[
                            { value: 'checkbox', label: '다중 선택', icon: <CheckSquareOutlined /> },
                            { value: 'radio', label: '단일 선택', icon: <CheckCircleOutlined /> },
                        ]}
                        onChange={value => {
                            setMode(value)
                            setSelectedKeys([])
                        }}
                    />
                    {withSearch && (
                        <Dropdown autoFocus trigger={['click']} menu={{
                            selectable: true,
                            multiple: true,
                            selectedKeys: visibleColumns,
                            items: [{ key: 'phone', label: '휴대전화' }, { key: 'joinedAt', label: '가입일' }],
                            onSelect: ({ selectedKeys }) => setVisibleColumns(selectedKeys),
                            onDeselect: ({ selectedKeys }) => setVisibleColumns(selectedKeys),
                        }}>
                            <Button data-button="subtle" icon={<SettingOutlined />}>열 설정</Button>
                        </Dropdown>
                    )}
                </div>
            </div>
            <Table<Member> className="fill-table"
                rowKey="email"
                rowSelection={rowSelection}
                columns={columns}
                dataSource={results}
                locale={{ emptyText: '검색 조건에 맞는 회원이 없습니다.' }}
                tableLayout="fixed"
                scroll={{ y: '100%', x: 460 + (showPhone ? phoneWidth : 0) + (showDate ? dateWidth : 0) }}
                pagination={{ current: page, pageSize: 6, showSizeChanger: false, showTotal: total => '총 ' + total + '명' }}
                onChange={(pagination, filters, _sorter, { action }) => {
                    setPage(pagination.current ?? 1)
                    if (action === 'filter') {
                        const value = filters.status?.[0]
                        setFilter(value === '활동' || value === '휴면' ? value : null)
                        setSelectedKeys([])
                    }
                }}
            />
        </div>
    )
}

function ProTableSource() {
    return (
        <div className="content-area">
            <div className="table-toolbar">
                <Typography.Text strong>MemberProTable.tsx</Typography.Text>
                <Typography.Text copyable={{ text: proTableSource }}>소스 복사</Typography.Text>
            </div>
            <p>
                앞의 두 탭은 antd로 실행합니다. 아래 예제는 별도 패키지인 @ant-design/pro-components가
                설치된 환경에서 members.ts 옆에 두고 사용하세요. 열 설정으로 검색 폼을 만들고
                <code> toolBarRender</code>로 선택 해제 버튼을 추가합니다.
            </p>
            <pre tabIndex={0} aria-label="ProTable 참고 소스" className={cx('source')}><code>{proTableSource}</code></pre>
        </div>
    )
}

export function MemberManagementPage() {
    const [active, setActive] = useTabState('mode', 'table')
    return (
        <div className="content-area list-page">
            <div className="page-heading">
                <Typography.Title level={1} className="page-title">회원 관리</Typography.Title>
            </div>
            <Tabs className="list-tabs" activeKey={active} onChange={setActive}
                destroyOnHidden
                items={[
                    { key: 'table', label: '기본 Table', children: <MemberTable /> },
                    { key: 'search', label: '검색 폼 + 툴바', children: <MemberTable withSearch /> },
                    { key: 'source', label: 'ProTable 참고 소스', children: <ProTableSource /> },
                ]}
            />
        </div>
    )
}
