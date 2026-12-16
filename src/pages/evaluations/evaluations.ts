import { useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'

const companies = [
    '한빛테크', '다온산업', '새봄에너지', '리온물산', '한울건설', '미래정밀',
    '세림전자', '청명바이오', '온유식품', '해솔금속', '이든소재', '수림제약',
]

export const plans = companies.map((name, index) => ({
    number: String(1100016400 + index * 13),
    company: '(주)' + name,
}))

export const kinds = ['재정검증', '퇴직급여', '시산'] as const
export const statuses = ['산출대기', '산출완료', '검증대기', '확정'] as const

// 행은 플랜 정보와 평가별 작업 상태를 함께 갖는다. 한 플랜에 여러 평가가 있을 수 있다.
export type Evaluation = typeof plans[number] & {
    id: number
    name: string
    baseDate: string
    kind: typeof kinds[number]
    created: string
    status: typeof statuses[number]
    confirmedAt?: string
    copy: boolean
}

const samples: Evaluation[] = Array.from({ length: 127 }, (_, index) => {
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

// 샘플 평가 내역은 홈과 결과 조회에서 공유한다. 새로고침하면 초기화된다.
export function useEvaluations() {
    const client = useQueryClient()
    const { data: rows } = useQuery({
        queryKey: ['evaluations'], queryFn: () => samples, initialData: samples,
        staleTime: Infinity, gcTime: Infinity,
    })

    function update(next: Evaluation[]) {
        client.setQueryData(['evaluations'], next)
    }

    return { rows, update }
}

export function downloadRows(rows: Evaluation[]) {
    const data = [
        ['플랜번호', '플랜명', '이름', '평가기준일자', '평가구분', '생성일자', '진행상태'],
        ...rows.map(row => [row.number, row.company, row.name, row.baseDate, row.kind, row.created, row.status]),
    ]
    const csv = data.map(row => row.map(value =>
        '"' + value.replace(/^[=+@\-\t\r]/, "'$&").replaceAll('"', '""') + '"').join(',')).join('\r\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }))
    link.download = '평가목록.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
