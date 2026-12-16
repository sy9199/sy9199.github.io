import { AppstoreOutlined, BookOutlined, ExportOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/common/Icon/Icon'
import { menu, type MenuItem } from '@/routes/workspace'
import { bindClassNames } from '@/utils/classNames'
import styles from './Layout.module.css'

const cx = bindClassNames(styles)

// 접히는 동안에도 높이를 계산할 수 있도록 내용을 두고 포커스 진입만 즉시 차단한다.
function MenuPanel({ id, open, children }: { id: string, open: boolean, children: ReactNode }) {
    return (
        <div id={'menu-' + id} className={cx('panel')} inert={!open}>
            <div>{children}</div>
        </div>
    )
}

// 상위 메뉴를 닫아도 하위 메뉴의 펼침 상태를 유지한다.
type SidebarProps = {
    activePath: string
    expanded: Set<string>
    onToggle: (id: string) => void
    onVisit: () => void
}

export function Sidebar({ activePath, expanded, onToggle, onVisit }: SidebarProps) {
    function renderMenu(items: MenuItem[], depth = 1): ReactNode {
        return items.map(item => {
            const label = <>{item.icon && <Icon name={item.icon} size={19} />}{item.label}</>
            const className = cx('menuItem', {
                section: depth === 2,
                pageLink: depth >= 3,
                active: item.path === activePath,
            })

            if ('children' in item) {
                const open = expanded.has(item.id)
                return (
                    <div key={item.id}>
                        <button type="button" className={className} aria-expanded={open}
                            aria-controls={'menu-' + item.id} onClick={() => onToggle(item.id)}>
                            {label}<Icon name="chevron-down" size={15} className={cx('arrow')} />
                        </button>
                        <MenuPanel id={item.id} open={open}>
                            {renderMenu(item.children, depth + 1)}
                        </MenuPanel>
                    </div>
                )
            }

            return (
                <Link key={item.path} to={item.path} className={className} onClick={onVisit}
                    aria-current={item.path === activePath ? 'page' : undefined}>
                    {label}
                </Link>
            )
        })
    }

    return (
        <nav className={cx('navigation')} aria-label="업무 메뉴">
            <div className={cx('tree')}>{renderMenu(menu)}</div>
            <a href="/markup" target="_blank" rel="noreferrer" className={cx('guideLink')}>
                <AppstoreOutlined />Markup<ExportOutlined />
            </a>
            <a href="/guide" target="_blank" rel="noreferrer" className={cx('guideLink')}>
                <BookOutlined />개발 가이드<ExportOutlined />
            </a>
        </nav>
    )
}
