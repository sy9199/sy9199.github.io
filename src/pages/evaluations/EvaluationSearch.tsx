import { useState } from 'react'
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { AutoComplete, Button, DatePicker, Input, Select } from 'antd'
import dayjs from 'dayjs'
import { useTabState } from '@/components/layout/useTabState'
import { bindClassNames } from '@/utils/classNames'
import { kinds, plans, statuses, type Evaluation } from './evaluations'
import styles from './Evaluation.module.css'

const cx = bindClassNames(styles)

// 날짜는 화면 복원과 비교를 위해 YYYY-MM-DD로 보관한다.
export type Criteria = { number: string, from: string, to: string, kind?: string, status?: string }
export const emptyCriteria: Criteria = { number: '', from: '', to: '' }

export function matches(row: Evaluation, query: Criteria) {
    return row.number.includes(query.number.trim()) && (!query.kind || row.kind === query.kind)
        && (!query.status || row.status === query.status)
        && (!query.from || row.baseDate >= query.from) && (!query.to || row.baseDate <= query.to)
}

export function EvaluationSearch({ onSearch, resultsOnly }: {
    onSearch: (query: Criteria) => void
    resultsOnly: boolean
}) {
    const [draft, setDraft] = useTabState('draft', emptyCriteria)
    const [open, setOpen] = useState(false)
    const plan = plans.find(item => item.number === draft.number)

    return (
        <form role="search" aria-label="평가 조회" className={cx('search-area filters')}
            onSubmit={event => {
                event.preventDefault()
                onSearch(draft)
            }}
            onReset={() => {
                setDraft(emptyCriteria)
                onSearch(emptyCriteria)
            }}>
            <div className={cx('field plan')}>
                <label htmlFor="plan-no">플랜번호</label>
                <div className={cx('lookup')}>
                    <AutoComplete id="plan-no" value={draft.number} open={open}
                        onOpenChange={setOpen} onChange={number => setDraft({ ...draft, number })}
                        notFoundContent="일치하는 플랜이 없습니다." popupMatchSelectWidth={290} placeholder="플랜번호 입력"
                        options={plans.filter(item => item.number.includes(draft.number)).map(item => ({
                            value: item.number, label: item.number + ' · ' + item.company,
                        }))} />
                    <Button data-button="subtle" aria-label="플랜 찾기" icon={<SearchOutlined />} onClick={() => {
                        document.getElementById('plan-no')?.focus()
                        setOpen(true)
                    }} />
                </div>
                <Input aria-label="플랜명" readOnly placeholder="플랜명" value={plan?.company ?? ''} />
            </div>
            <div className={cx('field dates')}>
                <label htmlFor="date-from">결산년월</label>
                <DatePicker.RangePicker id={{ start: 'date-from', end: 'date-to' }}
                    placeholder={['시작일', '종료일']} format="YYYY.MM.DD" separator="~"
                    value={draft.from ? [dayjs(draft.from), dayjs(draft.to)] : null}
                    onChange={range => setDraft({
                        ...draft, from: range?.[0]?.format('YYYY-MM-DD') ?? '', to: range?.[1]?.format('YYYY-MM-DD') ?? '',
                    })} />
            </div>
            <div className={cx('field')}>
                <label htmlFor="evaluation-kind">평가구분</label>
                <Select id="evaluation-kind" placeholder="전체" allowClear value={draft.kind}
                    options={kinds.map(value => ({ value }))} onChange={kind => setDraft({ ...draft, kind })} />
            </div>
            <div className={cx('field')}>
                <label htmlFor="evaluation-status">진행상태</label>
                <Select id="evaluation-status" placeholder="전체" allowClear value={draft.status}
                    options={statuses.filter(value => !resultsOnly || value !== '산출대기').map(value => ({ value }))}
                    onChange={status => setDraft({ ...draft, status })} />
            </div>
            <div className={cx('searchButtons')}>
                <Button data-button="primary" type="primary" icon={<SearchOutlined />} htmlType="submit">조회</Button>
                <Button data-button="neutral" icon={<ReloadOutlined />} htmlType="reset">초기화</Button>
            </div>
        </form>
    )
}
