import { PlusOutlined, SearchOutlined } from '@ant-design/icons'
import { Alert, Button, Input, Modal, Pagination, Table, Tabs, Tag, Typography } from 'antd'
import { useState } from 'react'

const members = [
    { key: 1, name: '김민지', department: '기획팀', active: true },
    { key: 2, name: '이준호', department: '개발팀', active: false },
    { key: 3, name: '박수현', department: '운영팀', active: true },
]

const columns = [
    { title: '이름', dataIndex: 'name' },
    { title: '부서', dataIndex: 'department' },
    {
        title: '상태', dataIndex: 'active',
        render: (active: boolean) => <Tag color={active ? 'green' : 'default'}>{active ? '사용' : '중지'}</Tag>,
    },
]

export function LayoutPage() {
    const [name, setName] = useState('')
    const [keyword, setKeyword] = useState('')
    const results = members.filter(member => member.name.includes(keyword))

    return (
        <section className="content-area">
            <h2>목록 화면 <code>.content-area</code></h2>
            <div className="page-heading">
                <h3 className="page-title">회원 조회</h3>
                <code>.page-heading</code>
            </div>
            <form className="search-area" onSubmit={event => {
                event.preventDefault()
                setKeyword(name.trim())
            }}>
                <div className="form-field">
                    <label className="field-label" htmlFor="name">이름</label>
                    <Input id="name" value={name} onChange={event => setName(event.target.value)} placeholder="이름 입력" allowClear />
                </div>
                <div className="button-group">
                    <Button onClick={() => { setName(''); setKeyword('') }}>초기화</Button>
                    <Button type="primary" htmlType="submit">조회</Button>
                </div>
            </form>
            <div className="table-toolbar">
                <span role="status">총 {results.length}건</span>
                <code>.table-toolbar</code>
            </div>
            <Table columns={columns} dataSource={results} pagination={false} scroll={{ x: 360 }} />
            <p className="page-description">검색 조건은 .search-area 안에 두고, 입력 항목은 .form-field로 묶습니다.</p>
        </section>
    )
}

export function TypographyPage() {
    return (
        <>
            <section>
                <h2>제목 · h1 ~ h3</h2>
                <Typography.Title>회원 관리</Typography.Title>
                <Typography.Title level={2}>회원 정보</Typography.Title>
                <Typography.Title level={3}>기본 정보</Typography.Title>
            </section>
            <section>
                <h2>본문 · p, strong, a</h2>
                <Typography.Paragraph>검색 결과는 <strong>최근 등록순</strong>으로 표시됩니다.</Typography.Paragraph>
                <Typography.Link href="/markup/table">표 예시 보기</Typography.Link>
                <p className="page-description">보조 설명에는 .page-description을 사용합니다.</p>
            </section>
        </>
    )
}

export function ButtonPage() {
    return (
        <>
            <section>
                <h2>유형</h2>
                <div className="button-group">
                    <Button type="primary">저장</Button>
                    <Button>취소</Button>
                    <Button type="dashed">추가</Button>
                    <Button type="text">닫기</Button>
                    <Button danger>삭제</Button>
                </div>
            </section>
            <section>
                <h2>크기</h2>
                <div className="button-group">
                    <Button size="large">크게</Button>
                    <Button>기본</Button>
                    <Button size="small">작게</Button>
                </div>
            </section>
            <section>
                <h2>아이콘 · 비활성화 · 로딩</h2>
                <div className="button-group">
                    <Button icon={<SearchOutlined />}>조회</Button>
                    <Button icon={<PlusOutlined />} aria-label="추가" />
                    <Button disabled>저장</Button>
                    <Button type="primary" loading>저장 중</Button>
                </div>
            </section>
            <section className="content-area">
                <h2>정렬 <code>.button-group</code></h2>
                <div className="button-group"><Button>왼쪽</Button></div>
                <div className="button-group buttons-center"><Button>가운데</Button><code>.buttons-center</code></div>
                <div className="button-group buttons-end"><code>.buttons-end</code><Button>오른쪽</Button></div>
            </section>
        </>
    )
}

export function TablePage() {
    return (
        <>
            <section>
                <h2>기본 목록 · 행 선택</h2>
                <Table rowSelection={{}} columns={columns} dataSource={members} pagination={false} scroll={{ x: 420 }} />
            </section>
            <section>
                <h2>빈 목록</h2>
                <Table columns={columns} dataSource={[]} locale={{ emptyText: '조회 결과가 없습니다.' }} pagination={false} />
            </section>
        </>
    )
}

export function TabPage() {
    const items = [
        { key: 'profile', label: '기본 정보', children: '이름 · 김민지' },
        { key: 'team', label: '소속 정보', children: '부서 · 기획팀' },
        { key: 'history', label: '변경 이력', disabled: true },
    ]
    return (
        <>
            <section><h2>기본</h2><Tabs items={items} /></section>
            <section><h2>카드형</h2><Tabs type="card" items={items} /></section>
        </>
    )
}

export function ModalPage() {
    const [open, setOpen] = useState(false)
    const [modal, contextHolder] = Modal.useModal()

    return (
        <section>
            <h2>안내 · 삭제 확인</h2>
            <div className="button-group">
                <Button onClick={() => setOpen(true)}>안내 열기</Button>
                <Button danger onClick={() => modal.confirm({
                    title: '선택한 항목을 삭제하시겠습니까?',
                    content: '예시 화면이므로 실제 데이터는 유지됩니다.',
                    okText: '삭제', cancelText: '취소', okButtonProps: { danger: true },
                })}>삭제 확인 열기</Button>
            </div>
            <Modal title="저장 완료" open={open} onCancel={() => setOpen(false)}
                footer={<Button type="primary" onClick={() => setOpen(false)}>확인</Button>}>
                변경한 회원 정보를 저장했습니다.
            </Modal>
            {contextHolder}
        </section>
    )
}

export function AlertPage() {
    return (
        <section className="content-area">
            <h2>상태별 안내</h2>
            <Alert showIcon type="info" title="조회 기간은 최대 3개월입니다." />
            <Alert showIcon type="success" title="저장했습니다." />
            <Alert showIcon type="warning" title="저장하지 않은 변경 사항이 있습니다." />
            <Alert showIcon type="error" title="저장에 실패했습니다." description="입력한 내용을 확인한 뒤 다시 시도하세요." />
        </section>
    )
}

export function PaginationPage() {
    return (
        <>
            <section><h2>기본 · 페이지당 건수</h2><Pagination total={120} showSizeChanger responsive /></section>
            <section><h2>간단형</h2><Pagination simple total={120} /></section>
        </>
    )
}
