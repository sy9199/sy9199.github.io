import {
    CopyOutlined, DeleteOutlined, FileExcelOutlined, HomeOutlined, PlayCircleOutlined, PlusOutlined,
} from '@ant-design/icons'
import {
    Breadcrumb, Button, ConfigProvider, DatePicker, Descriptions, Form, Input, Modal, Pagination,
    Popconfirm, Select, Table, Typography, message, type GetRef, type TableColumnsType,
} from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useRef, useState, type Key } from 'react'
import { useLocation } from 'react-router-dom'
import { useTabState } from '@/components/layout/useTabState'
import { bindClassNames } from '@/utils/classNames'
import { downloadRows, kinds, plans, statuses, useEvaluations, type Evaluation } from './evaluations'
import { EvaluationSearch, emptyCriteria, matches } from './EvaluationSearch'
import styles from './Evaluation.module.css'

const cx = bindClassNames(styles)

// 평가 목록 임시 데이터 (API 연동 시 교체)
const sampleEvaluations: Evaluation[] = Array.from({ length: 127 }, (_, index) => {
    const month = dayjs('2026-12-01').subtract(Math.floor(index / plans.length), 'month')
    const kind = kinds[(index + month.month() + 1) % kinds.length]
    return {
        ...plans[index % plans.length],
        id: 127 - index,
        name: month.format('YY.MM') + ' ' + kind,
        baseDate: month.endOf('month').format('YYYY-MM-DD'),
        created: month.date(15 - index % plans.length).format('YYYY-MM-DD'),
        kind,
        status: statuses[[1, 0, 2, 3, 1, 2, 0][index % 7]],
        copy: false,
    }
})

const statusColors = { 산출대기: 'pending', 산출완료: 'done', 검증대기: 'review', 확정: 'confirmed' }
const details = [
    { title: '평가설계', label: '설계' },
    { title: '적립금조회', label: '적립금' },
    { title: '샘플테스트', label: '테스트' },
    { title: '결과조회', label: '결과' },
]

// 생성 폼에서는 날짜 선택기의 Dayjs 값을 받아 저장할 때 문자열로 변환한다.
type NewEvaluation = Pick<Evaluation, 'number' | 'kind' | 'name'> & { date: Dayjs }

export function EvaluationPage() {
    const resultsOnly = useLocation().pathname !== '/'
    const title = resultsOnly ? '평가 결과 조회' : '평가 및 관리'
    const { rows, update } = useEvaluations(sampleEvaluations)
    const [query, setQuery] = useTabState('query', emptyCriteria)
    const table = useRef<GetRef<typeof Table>>(null)
    const [page, setPage] = useTabState('page', 1)
    const [size, setSize] = useTabState('size', 15)
    const [copies, setCopies] = useTabState('copies', false)
    const [keys, setKeys] = useTabState<Key[]>('selected', [])
    const [dialog, setDialog] = useState<{ title: string, row: Evaluation } | null>(null)
    const [creating, setCreating] = useState(false)
    const [notice, context] = message.useMessage()
    const list = rows.filter(row => matches(row, query)
        && (!resultsOnly || row.status !== '산출대기') && (!copies || row.copy))
    const selected = list.filter(row => keys.includes(row.id))
    const current = Math.min(page, Math.ceil(list.length / size) || 1)
    const today = dayjs().format('YYYY-MM-DD')
    const nextId = (rows[0]?.id ?? 0) + 1

    function changePage(next: number) {
        setPage(next)
        table.current?.scrollTo({ top: 0 })
    }

    function resetSelection() {
        setKeys([])
        changePage(1)
    }

    function changeStatus(status: Evaluation['status']) {
        update(rows.map(row => keys.includes(row.id)
            ? { ...row, status, confirmedAt: status === '확정' ? today : undefined }
            : row))
        setKeys([])
        notice.success(selected.length + '건을 ' + status + ' 상태로 변경했습니다.')
    }

    function duplicate() {
        const row = selected[0]
        if (!row) return
        update([{ ...row, id: nextId, name: row.name + ' (사본)', copy: true, status: '산출대기', created: today }, ...rows])
        resetSelection()
        notice.success('사본을 생성했습니다.')
    }

    function create(values: NewEvaluation) {
        const plan = plans.find(item => item.number === values.number)
        if (!plan) return
        update([{
            ...plan, name: values.name.trim(), baseDate: values.date.format('YYYY-MM-DD'), kind: values.kind,
            status: '산출대기', created: today, copy: false, id: nextId,
        }, ...rows])
        setCreating(false)
        setCopies(false)
        resetSelection()
        notice.success('평가 목록을 생성했습니다.')
    }

    const columns: TableColumnsType<Evaluation> = [
        { title: '플랜번호', dataIndex: 'number', width: 96 },
        { title: '플랜명', dataIndex: 'company', ellipsis: true },
        { title: '이름', dataIndex: 'name', ellipsis: true },
        { title: '평가기준일자', dataIndex: 'baseDate', width: 94, align: 'center' },
        { title: '평가구분', dataIndex: 'kind', width: 72, align: 'center' },
        { title: '생성일자', dataIndex: 'created', width: 94, align: 'center' },
        ...details.map(({ title, label }) => ({
            title, key: title, width: 72, align: 'center' as const,
            render: (_: unknown, row: Evaluation) => (
                <Button data-button="text" size="small" className={cx('detailButton')}
                    disabled={(label === '결과' || label === '테스트') && row.status === '산출대기'}
                    aria-label={row.company + ' ' + title}
                    onClick={() => setDialog({ title, row })}>{label}</Button>
            ),
        })),
        {
            title: '진행상태', dataIndex: 'status', width: 88, align: 'center',
            render: (_, row) => <span className={cx('status', statusColors[row.status])}>{row.status}</span>,
        },
        {
            title: '확정일자', width: 94, align: 'center',
            render: (_, row) => row.status === '확정' ? row.confirmedAt ?? row.created : '–',
        },
    ]
    const locked = selected.some(row => row.status === '확정')
    const singleStatus = selected.length && selected.every(row => row.status === selected[0].status)
        ? selected[0].status : null

    return (
        <div className={cx('list-page evaluation')}>
            {context}
            <div className="page-heading">
                <Typography.Title className="page-title" level={1}>{title}</Typography.Title>
                <Breadcrumb className={cx('crumbs')} separator="›" items={[
                    { title: <HomeOutlined /> }, { title: '연금계리' }, { title: '평가 관리' }, { title },
                ]} />
            </div>
            <EvaluationSearch resultsOnly={resultsOnly} onSearch={values => {
                setQuery(values)
                setCopies(false)
                resetSelection()
            }} />
            <div className={cx('table-toolbar toolbar')}>
                <div className={cx('summary')}>
                    <h2>{copies ? '사본 목록' : '평가 목록'}</h2>
                    <output>총 <strong>{list.length}</strong>건{selected.length > 0 && ' · ' + selected.length + '건 선택'}</output>
                </div>
                <div className={cx('button-group actions')}>
                    {!resultsOnly && <>
                        <Button data-button="primary" icon={<PlayCircleOutlined />} disabled={!selected.length || locked}
                            onClick={() => changeStatus('산출완료')}>평가실행</Button>
                        <Button data-button="secondary" icon={<CopyOutlined />} disabled={selected.length !== 1} onClick={duplicate}>평가목록복사</Button>
                        <Popconfirm title={selected.length + '건을 삭제할까요?'} okText="삭제" cancelText="취소"
                            okButtonProps={{ 'data-button': 'dangerSolid' }} cancelButtonProps={{ 'data-button': 'neutral' }}
                            onConfirm={() => {
                                update(rows.filter(row => !keys.includes(row.id)))
                                resetSelection()
                            }}>
                            <Button data-button="danger" icon={<DeleteOutlined />} disabled={!selected.length || locked}>평가목록삭제</Button>
                        </Popconfirm>
                        <Button data-button="primary" type="primary" icon={<PlusOutlined />} onClick={() => setCreating(true)}>평가목록생성</Button>
                    </>}
                    <Button data-button="secondary" icon={<FileExcelOutlined />} disabled={!list.length} title="엑셀용 CSV 다운로드"
                        onClick={() => downloadRows(list)}>엑셀다운</Button>
                    {!resultsOnly && <>
                        <Button data-button={singleStatus === '검증대기' ? 'warning' : 'secondary'} disabled={singleStatus !== '검증대기' && singleStatus !== '산출완료'}
                            onClick={() => changeStatus(singleStatus === '검증대기' ? '산출완료' : '검증대기')}>
                            {singleStatus === '검증대기' ? '검증취소' : '검증대기'}
                        </Button>
                        <Button data-button={singleStatus === '확정' ? 'warning' : 'success'} disabled={singleStatus !== '검증대기' && singleStatus !== '확정'}
                            onClick={() => changeStatus(singleStatus === '확정' ? '검증대기' : '확정')}>
                            {singleStatus === '확정' ? '확정취소' : '확정'}
                        </Button>
                        <Button data-button="primary" aria-pressed={copies} onClick={() => {
                            setCopies(!copies)
                            resetSelection()
                        }}>{copies ? '전체조회' : '사본조회'}</Button>
                    </>}
                </div>
            </div>
            <ConfigProvider theme={{ components: { Table: {
                cellFontSizeSM: 13, cellPaddingBlockSM: 7, cellPaddingInlineSM: 5,
                rowSelectedBg: '#fff2df', rowSelectedHoverBg: '#ffead0',
            } } }}>
                <Table<Evaluation>
                    ref={table} rowKey="id" className={cx('fill-table grid')} size="small"
                    columns={columns} dataSource={list.slice((current - 1) * size, current * size)}
                    scroll={{ x: 1070, y: '100%' }} pagination={false}
                    rowSelection={resultsOnly ? undefined : {
                        fixed: true, columnWidth: 40, selectedRowKeys: keys, onChange: setKeys,
                        preserveSelectedRowKeys: true,
                        getTitleCheckboxProps: () => ({ 'aria-label': '현재 페이지 전체 선택' }),
                        getCheckboxProps: row => ({ 'aria-label': row.company + ' ' + row.name + ' 선택' }),
                    }}
                    locale={{ emptyText: '조회된 평가 내역이 없습니다.' }}
                />
            </ConfigProvider>
            <div className={cx('pager')}>
                <Pagination current={current} total={list.length} pageSize={size}
                    showSizeChanger={false} onChange={changePage} size="small" responsive />
                <Select aria-label="페이지 표시 건수" size="small" value={size}
                    options={[15, 30, 50].map(value => ({ value, label: value + '개씩 보기' }))}
                    onChange={value => {
                        setSize(value)
                        changePage(1)
                    }} />
            </div>
            <Modal title={dialog?.title} open={!!dialog} footer={null} onCancel={() => setDialog(null)}>
                {dialog && <Descriptions column={1} size="small" bordered items={[
                    { key: 'company', label: '플랜명', children: dialog.row.company },
                    { key: 'number', label: '플랜번호', children: dialog.row.number },
                    { key: 'name', label: '이름', children: dialog.row.name },
                    { key: 'date', label: '평가기준일자', children: dialog.row.baseDate },
                    { key: 'status', label: '진행상태', children: dialog.row.status },
                ]} />}
            </Modal>
            <Modal title="평가목록생성" open={creating} destroyOnHidden okText="생성" cancelText="취소"
                onCancel={() => setCreating(false)}
                cancelButtonProps={{ 'data-button': 'neutral' }}
                okButtonProps={{ 'data-button': 'primary', htmlType: 'submit', form: 'new-evaluation' }}>
                <Form<NewEvaluation> name="new-evaluation" layout="vertical" onFinish={create}
                    initialValues={{ number: plans.find(plan => plan.number === query.number)?.number ?? plans[0].number, kind: kinds[0], date: dayjs().endOf('month') }}>
                    <Form.Item name="number" label="플랜" rules={[{ required: true }]}>
                        <Select options={plans.map(plan => ({ value: plan.number, label: plan.company + ' · ' + plan.number }))} />
                    </Form.Item>
                    <Form.Item name="name" label="이름" rules={[{ required: true, whitespace: true, message: '이름을 입력하세요.' }]}>
                        <Input maxLength={40} />
                    </Form.Item>
                    <Form.Item name="kind" label="평가구분" required>
                        <Select options={kinds.map(value => ({ value }))} />
                    </Form.Item>
                    <Form.Item name="date" label="평가기준일자" rules={[{ required: true, message: '날짜를 선택하세요.' }]}>
                        <DatePicker />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    )
}
