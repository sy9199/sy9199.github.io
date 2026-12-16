import { useEffect, useRef, useState } from 'react'
import { Button, Drawer, Input } from 'antd'
import {
  ArrowUpOutlined, CodeOutlined, HomeOutlined, MenuOutlined, RightOutlined, SearchOutlined,
} from '@ant-design/icons'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { groups, pages } from '../catalog'
import './guide.css'

function Navigation({ close }: { close?: () => void }) {
  const [query, setQuery] = useState('')
  const matches = pages.filter(page =>
    (page.group.title + ' ' + page.title).toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <nav aria-label="개발 가이드 메뉴">
      <Link className="logo" to="/guide" onClick={close}><CodeOutlined /> UI Guide</Link>
      <Input allowClear prefix={<SearchOutlined />} placeholder="가이드 검색" aria-label="가이드 검색"
        value={query} onChange={event => setQuery(event.target.value)} />
      <NavLink end to="/guide" onClick={close}><HomeOutlined /> 가이드 홈</NavLink>
      {!matches.length && <p role="status">검색 결과가 없습니다.</p>}
      {groups.map(group => {
        const topics = matches.filter(page => page.group === group)
        return topics.length > 0 && (
          <section key={group.path}>
            <h2><group.Icon /> {group.title}</h2>
            {topics.map(page => (
              <NavLink key={page.path} to={'/guide/' + page.path} onClick={close}>{page.title}</NavLink>
            ))}
          </section>
        )
      })}
    </nav>
  )
}

export function GuideLayout() {
  // 닫기와 페이지 선택은 메뉴가 사라진 뒤 포커스를 보낼 곳이 다르다.
  const [menu, setMenu] = useState<'open' | 'dismissed' | 'selected'>('dismissed')
  const open = menu === 'open'
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) {
      target.scrollIntoView()
    } else if (previousPath.current !== pathname) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname])

  const current = pages.find(page => '/guide/' + page.path === pathname.replace(/\/$/, '').toLowerCase())

  return (
    <div className="guide layout-with-lnb">
      <a className="skip" href="#main">본문 바로가기</a>
      <aside className="site-lnb"><Navigation /></aside>
      <Drawer title="가이드 메뉴" placement="left" size={280} open={open}
        rootClassName="guide-drawer" onClose={() => setMenu('dismissed')}
        focusable={{ focusTriggerAfterClose: menu !== 'selected' }}
        afterOpenChange={visible => {
          if (!visible && menu === 'selected') main.current?.focus({ preventScroll: true })
        }}>
        <Navigation close={() => setMenu('selected')} />
      </Drawer>
      <div className="workspace">
        <header>
          <Button className="toggle" icon={<MenuOutlined />} aria-label="메뉴 열기" aria-expanded={open} onClick={() => setMenu('open')} />
          <Link to="/guide">UI Guide</Link><RightOutlined />
          {current && <>{current.group.title}<RightOutlined /></>}
          <strong>{current?.title ?? (pathname.match(/^\/guide\/?$/i) ? '가이드 홈' : '404')}</strong>
          <Link to="/tasks">작업 보드 <ArrowUpOutlined rotate={45} /></Link>
        </header>
        <main ref={main} key={pathname} id="main" tabIndex={-1}><Outlet /></main>
      </div>
    </div>
  )
}
