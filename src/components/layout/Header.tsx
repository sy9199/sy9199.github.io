import {
    BellOutlined, MenuFoldOutlined, MenuUnfoldOutlined, SearchOutlined,
} from '@ant-design/icons'
import { AutoComplete, Avatar, Badge, Button, Input, Popover } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { workspacePages } from '@/routes/workspace'
import { bindClassNames } from '@/utils/classNames'
import styles from './Layout.module.css'

const cx = bindClassNames(styles)

export function Header({ expanded, onToggle }: { expanded: boolean, onToggle: () => void }) {
    const navigate = useNavigate()
    const [keyword, setKeyword] = useState('')
    const [unread, setUnread] = useState(true)
    const matches = workspacePages.filter(page => page.searchText.includes(keyword.trim()))

    function openPage(path: string) {
        setKeyword('')
        navigate(path)
    }

    return (
        <header className={cx('site-header header')}>
            <Link to="/" className={cx('brand')} aria-label="연금관리시스템 홈">
                <svg width="32" height="30" viewBox="0 0 32 30" aria-hidden="true">
                    <path fill="var(--color-brand-text)" d="M1 26 11 5h7L8 26z" />
                    <path fill="var(--color-brand)" d="M11 26 23 1h7L18 26z" />
                    <path fill="#ffb65e" d="m21 26 6-13 4 8-2 5z" />
                </svg>
                연금관리시스템
            </Link>
            <Button type="text" className={cx('toggle')} onClick={onToggle} aria-expanded={expanded}
                aria-label={expanded ? '메뉴 접기' : '메뉴 펼치기'}
                icon={expanded ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />} />
            <div className={cx('utilities')}>
                <AutoComplete
                    className={cx('menuSearch')}
                    value={keyword}
                    onChange={setKeyword}
                    onSelect={openPage}
                    options={matches.map(page => ({ value: page.path, label: page.label }))}
                    notFoundContent="일치하는 메뉴가 없습니다."
                    defaultActiveFirstOption
                >
                    <Input aria-label="업무 메뉴 검색" placeholder="메뉴 검색" prefix={<SearchOutlined />} />
                </AutoComplete>
                <Popover trigger="click" title="알림" placement="bottomRight"
                    onOpenChange={open => { if (open) setUnread(false) }}
                    content={<Link to="/evaluations/results">완료된 평가 결과를 확인하세요.</Link>}>
                    <Button type="text" aria-label={unread ? '알림 1건' : '알림'} icon={
                        <Badge dot={unread}><BellOutlined className={cx('bell')} /></Badge>
                    } />
                </Popover>
                <div className={cx('profile')}>
                    <Avatar className={cx('userIcon')}>김</Avatar>
                    <span>김민지 <small>선임매니저</small></span>
                </div>
            </div>
        </header>
    )
}
