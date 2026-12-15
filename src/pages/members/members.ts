import { useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'

// 회원 목록에는 가입 폼의 비밀번호와 동의 값을 보관하지 않는다.
export type Member = {
    name: string
    email: string
    phone: string
    status: '활동' | '휴면'
    joinedAt: string
}

const memberKey = ['members']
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

export function useMembers() {
    const queryClient = useQueryClient()
    const { data: members } = useQuery({
        queryKey: memberKey,
        queryFn: () => sampleMembers,
        initialData: sampleMembers,
        staleTime: Infinity,
        gcTime: Infinity,
    })

    function addMember({ name, email, phone }: Pick<Member, 'name' | 'email' | 'phone'>) {
        const member: Member = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone,
            status: '활동',
            joinedAt: dayjs().format('YYYY-MM-DD'),
        }
        queryClient.setQueryData<Member[]>(memberKey, (current = []) => [member, ...current])
    }

    return { members, addMember }
}
