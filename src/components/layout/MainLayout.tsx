import { Drawer, Grid } from 'antd'
import { useLayoutEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { defaultOpenIds, home, workspacePages, type WorkspacePage } from '@/routes/workspace'
import { bindClassNames } from '@/utils/classNames'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { WorkspaceTabs } from './WorkspaceTabs'
import type { TabMemory } from './useTabState'
import styles from './Layout.module.css'

const cx = bindClassNames(styles)

function openTab(page: WorkspacePage) {
    const memory: TabMemory = new Map()
    return { ...page, memory }
}

export function MainLayout() {
    const { pathname, key } = useLocation()
    const navigate = useNavigate()
    const path = pathname.replace(/\/+$/, '').toLowerCase() || '/'
    const page = workspacePages.find(item => item.path === path) ?? workspacePages[0]
    const [tabs, setTabs] = useState(() => [openTab(home)])
    const current = tabs.find(tab => tab.path === path)
    const [expanded, setExpanded] = useState(() => new Set(defaultOpenIds))
    const [collapsed, setCollapsed] = useState(false)
    const [drawer, setDrawer] = useState(false)
    const narrow = Grid.useBreakpoint().md === false

    // 직접 접근, 뒤로 가기, 페이지 내부 링크도 동일한 경로를 기준으로 처리한다.
    useLayoutEffect(() => {
        setTabs(previous => previous.some(tab => tab.path === page.path) ? previous : [...previous, openTab(page)])
        if (page.parentIds.length) setExpanded(previous => new Set([...previous, ...page.parentIds]))
        setDrawer(false)
    }, [page, key])

    function closeTab(target: string) {
        const index = tabs.findIndex(tab => tab.path === target)
        if (index <= 0) return
        if (target === path) navigate((tabs[index + 1] ?? tabs[index - 1]).path, { replace: true })
        setTabs(previous => previous.filter(tab => tab.path !== target))
    }

    function toggleBranch(id: string) {
        setExpanded(previous => {
            const next = new Set(previous)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
    }

    const sidebar = <Sidebar activePath={path} expanded={expanded} onToggle={toggleBranch} onVisit={() => setDrawer(false)} />

    return (
        <div className={cx('main-layout', { 'is-collapsed': collapsed || narrow })}>
            <title>{page.label + ' | 연금관리시스템'}</title>
            <a href="#workspace-main" className={cx('skip')}>본문 바로가기</a>
            <Header expanded={narrow ? drawer : !collapsed}
                onToggle={() => narrow ? setDrawer(!drawer) : setCollapsed(!collapsed)} />
            {narrow ? (
                <Drawer title="업무 메뉴" placement="left" size={256} open={drawer}
                    styles={{ body: { padding: 0 } }} onClose={() => setDrawer(false)}>
                    {sidebar}
                </Drawer>
            ) : (
                <aside className="app-sidebar" inert={collapsed}>{sidebar}</aside>
            )}
            <div className="workspace-body">
                <WorkspaceTabs pages={tabs} activePath={path} onClose={closeTab} />
                <main className="page-content" key={path} id="workspace-main" tabIndex={-1}>
                    {current && <Outlet context={current.memory} />}
                </main>
            </div>
        </div>
    )
}
