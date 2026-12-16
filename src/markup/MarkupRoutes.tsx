import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { FormPage } from './FormPage'
import {
    AlertPage, ButtonPage, LayoutPage, ModalPage, PaginationPage, TablePage, TabPage, TypographyPage,
} from './Examples'
import styles from './Markup.module.css'

const pages = [
    { title: 'Layout', Component: LayoutPage },
    { title: 'Typography', Component: TypographyPage },
    { title: 'Button', Component: ButtonPage },
    { title: 'Form', Component: FormPage },
    { title: 'Table', Component: TablePage },
    { title: 'Tab', Component: TabPage },
    { title: 'Modal', Component: ModalPage },
    { title: 'Alert', Component: AlertPage },
    { title: 'Pagination', Component: PaginationPage },
]

export default function MarkupRoutes() {
    return (
        <div className={styles.catalog}>
            <header className={styles.header}>
                <strong>Markup</strong>
                <nav aria-label="컴포넌트">
                    {pages.map(({ title }) => (
                        <NavLink key={title} to={'/markup/' + title.toLowerCase()}>{title}</NavLink>
                    ))}
                </nav>
            </header>
            <main className="content-area">
                <Routes>
                    <Route index element={<Navigate to="/markup/layout" replace />} />
                    {pages.map(({ title, Component }) => (
                        <Route key={title} path={title.toLowerCase()} element={
                            <>
                                <h1 className="page-title">{title}</h1>
                                <Component />
                            </>
                        } />
                    ))}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
        </div>
    )
}
