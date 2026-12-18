import { PlusOutlined } from '@ant-design/icons'
import { Button, Modal, Table, Typography } from 'antd'
import { useTabState } from '@/components/layout/useTabState'
import { useRef } from 'react'
import { BenefitForm, type BenefitValues } from './BenefitForm'
import styles from './Benefit.module.css'

const plan = { number: 'PLAN-0001', name: '퇴직급여 기본 플랜' }

const defaults: BenefitValues = {
    name: '',
    note: '',
    category: '퇴직급여',
    base: '월평균임금',
    start: '기산일',
    calculation: '일할계산',
    years: 1,
    method: '단수제',
    allocation: '기산기간',
    multiplier: 1,
}

// 같은 이름의 급여도 정확한 행을 수정할 수 있도록 목록에서만 식별자를 관리한다.
type Benefit = BenefitValues & { id: number }

export function BenefitPage() {
    const [items, setItems] = useTabState<Benefit[]>('items', [
        { ...defaults, id: 1, name: '기본 퇴직급여' },
    ])
    const [open, setOpen] = useTabState('open', true)
    const [editing, setEditing] = useTabState<Benefit | null>('editing', null)
    const registerButton = useRef<HTMLButtonElement>(null)

    function showForm(item: Benefit | null) {
        setEditing(item)
        setOpen(true)
    }

    function save(values: BenefitValues) {
        const data = { ...values, name: values.name.trim() }
        setItems(current => editing
            ? current.map(item => item.id === editing.id ? { ...data, id: item.id } : item)
            : [...current, { ...data, id: current.length + 1 }])
        setOpen(false)
    }

    return (
        <>
            <div className="page-heading">
                <Typography.Title level={1} className="page-title">급여설계</Typography.Title>
                <Button data-button="primary" ref={registerButton} type="primary" icon={<PlusOutlined />} onClick={() => showForm(null)}>
                    급여 등록
                </Button>
            </div>
            <p className="page-description">{plan.name} · {plan.number}</p>
            <Table<Benefit> className="fill-table"
                rowKey="id"
                dataSource={items}
                pagination={false}
                scroll={{ x: 700, y: '100%' }}
                onRow={item => ({ onDoubleClick: () => showForm(item) })}
                columns={[
                    { title: '이름', dataIndex: 'name' },
                    { title: '급여구분', dataIndex: 'category' },
                    { title: '기산기간 정의', dataIndex: 'start' },
                    { title: '지급률 설계', dataIndex: 'method' },
                    {
                        title: '관리',
                        width: 96,
                        render: (_, item) => (
                            <Button data-button="text" aria-label={item.name + ' 수정'} onClick={() => showForm(item)}>수정</Button>
                        ),
                    },
                ]}
            />
            <Typography.Paragraph type="secondary" className="page-description">
                행을 더블클릭하거나 수정 버튼을 누르세요. 예시 데이터는 탭을 닫으면 초기화됩니다.
            </Typography.Paragraph>
            <Modal
                open={open}
                title="급여 등록/수정"
                width={920}
                centered
                destroyOnHidden
                mask={{ closable: false }}
                classNames={{
                    container: styles.dialog,
                    title: styles.dialogTitle,
                    close: styles.closeButton,
                    footer: `button-group buttons-end ${styles.footer}`,
                }}
                onCancel={() => setOpen(false)}
                afterClose={() => {
                    if (document.activeElement === document.body) registerButton.current?.focus()
                }}
                footer={
                    <>
                        <Button data-button="primary" type="primary" htmlType="submit" form="benefit-form">
                            {editing ? '수정' : '등록'}
                        </Button>
                        <Button data-button="neutral" onClick={() => setOpen(false)}>닫기</Button>
                    </>
                }
            >
                <BenefitForm plan={plan} initialValues={editing ?? defaults} onSave={save} />
            </Modal>
        </>
    )
}
