import type { ComponentType } from 'react'
import type { IconName } from '@/components/common/Icon/Icon'
import { BenefitPage } from '@/pages/benefits/BenefitPage'
import { EvaluationPage } from '@/pages/evaluations/EvaluationPage'
import { PlanPage } from '@/pages/evaluations/PlanPage'
import { MemberListPage } from '@/pages/members/MemberListPage'
import { MemberListPage2 } from '@/pages/members/MemberListPage2'
import { MemberManagementPage } from '@/pages/members/MemberManagementPage'
import { MemberSignupPage } from '@/pages/members/MemberSignupPage'
import { TaskPage } from '@/pages/TaskPage'

// 화면 주소와 제목은 라우터, 메뉴, 열린 탭에서 함께 사용한다.
export type WorkspacePage = { path: string, label: string, Component: ComponentType }

export const home: WorkspacePage = { path: '/', label: '평가 및 관리', Component: EvaluationPage }

// 아코디언은 자식 메뉴를, 링크는 이동할 경로와 화면을 가진다.
type MenuBranch = {
    id: string
    label: string
    defaultOpen?: boolean
    children: [MenuItem, ...MenuItem[]]
    path?: never
}

export type MenuItem = (MenuBranch | WorkspacePage) & { icon?: IconName }

export const menu: MenuItem[] = [
    {
        id: 'pension', label: '연금계리', icon: 'pension', defaultOpen: true,
        children: [
            {
                id: 'evaluation', label: '평가 관리', defaultOpen: true,
                children: [
                    home,
                    { path: '/evaluations/results', label: '평가 결과 조회', Component: EvaluationPage },
                ],
            },
            {
                id: 'plan', label: '플랜 관리', defaultOpen: true,
                children: [
                    { path: '/plans', label: '플랜 조회', Component: PlanPage },
                    { path: '/benefits', label: '급여 등록/수정', Component: BenefitPage },
                ],
            },
        ],
    },
    {
        id: 'members', label: '회원 업무', icon: 'members', defaultOpen: true,
        children: [
            {
                id: 'accounts', label: '회원 정보', defaultOpen: true,
                children: [
                    { path: '/members', label: '회원 목록', Component: MemberListPage },
                    { path: '/members/list2', label: '회원 목록 2', Component: MemberListPage2 },
                    { path: '/members/signup', label: '회원가입', Component: MemberSignupPage },
                ],
            },
            { path: '/members/manage', label: '회원 관리', Component: MemberManagementPage },
        ],
    },
    { path: '/tasks', label: '작업 목록', icon: 'apps', Component: TaskPage },
]

// 진입 경로에 따라 필요한 상위 메뉴만 열고, 헤더에서는 상위 메뉴 이름도 검색한다.
export const defaultOpenIds: string[] = []
export const workspacePages: (WorkspacePage & { parentIds: string[], searchText: string })[] = []

function collectMenu(items: MenuItem[], parents: MenuBranch[] = []) {
    for (const item of items) {
        if ('children' in item) {
            if (item.defaultOpen) defaultOpenIds.push(item.id)
            collectMenu(item.children, [...parents, item])
        } else {
            workspacePages.push({
                ...item,
                parentIds: parents.map(parent => parent.id),
                searchText: [...parents.map(parent => parent.label), item.label].join(''),
            })
        }
    }
}

collectMenu(menu)
