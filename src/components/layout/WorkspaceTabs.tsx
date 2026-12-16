import { EllipsisOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Dropdown } from 'antd'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '@/components/common/Icon/Icon'
import { bindClassNames } from '@/utils/classNames'
import { home, type WorkspacePage } from '@/routes/workspace'
import styles from './WorkspaceTabs.module.css'

const cx = bindClassNames(styles)

// 배치 위치와 무관하게 열린 페이지와 닫기 동작만 전달받는다.
type WorkspaceTabsProps = {
    pages: WorkspacePage[]
    activePath: string
    onClose: (path: string) => void
}

export function WorkspaceTabs({ pages, activePath, onClose }: WorkspaceTabsProps) {
    const navigate = useNavigate()
    const location = useLocation()
    const strip = useRef<HTMLDivElement>(null)
    const [left, setLeft] = useState(false)
    const [right, setRight] = useState(false)

    function updateArrows() {
        const node = strip.current
        if (!node) return
        setLeft(node.scrollLeft > 1)
        setRight(node.scrollLeft + node.clientWidth < node.scrollWidth - 1)
    }

    useLayoutEffect(() => {
        const node = strip.current
        if (!node) return
        function reveal() {
            const tab = node?.querySelector<HTMLElement>('[aria-current="page"]')?.parentElement
            if (!node || !tab) return
            const start = tab.offsetLeft
            const end = start + tab.offsetWidth
            if (start < node.scrollLeft) node.scrollLeft = start
            else if (end > node.scrollLeft + node.clientWidth) node.scrollLeft = end - node.clientWidth
            updateArrows()
        }
        reveal()
        const observer = new ResizeObserver(reveal)
        observer.observe(node)
        return () => observer.disconnect()
    }, [activePath, pages, location.key])

    function scroll(direction: number) {
        const node = strip.current
        if (node) node.scrollBy({
            left: direction * node.clientWidth * 0.8,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        })
    }

    return (
        <nav className={cx('tabs')} aria-label="열린 페이지">
            <div ref={strip} className={cx('strip')} onScroll={updateArrows}>
                {pages.map(({ path, label }) => (
                    <div key={path} className={cx('tab', { home: path === home.path, active: path === activePath })}>
                        <Link to={path} aria-current={path === activePath ? 'page' : undefined} title={label}>
                            {path === home.path ? '홈' : label}
                        </Link>
                        {path !== home.path && (
                            <button type="button" aria-label={label + ' 탭 닫기'} onClick={() => {
                                onClose(path)
                                requestAnimationFrame(() => {
                                    strip.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus({ preventScroll: true })
                                })
                            }}>
                                <Icon name="close" size={14} />
                            </button>
                        )}
                    </div>
                ))}
            </div>
            <div className={cx('controls')}>
                {(left || right) && <>
                    <button type="button" disabled={!left} aria-label="탭 왼쪽으로 이동" onClick={() => scroll(-1)}>
                        <LeftOutlined />
                    </button>
                    <button type="button" disabled={!right} aria-label="탭 오른쪽으로 이동" onClick={() => scroll(1)}>
                        <RightOutlined />
                    </button>
                </>}
                <Dropdown trigger={['click']} placement="bottomRight" autoFocus menu={{
                    selectedKeys: [activePath],
                    items: pages.map(page => ({ key: page.path, label: page.label })),
                    onClick: ({ key }) => navigate(key),
                }}>
                    <button type="button" aria-label="열린 페이지 목록"><EllipsisOutlined /></button>
                </Dropdown>
            </div>
        </nav>
    )
}
