import type { ReactNode } from 'react'
import type { Module } from '../data/curriculum'
import CourseSidebar from './CourseSidebar'

export default function CourseLayout({
  module,
  children,
  aside,
}: {
  module: Module
  children: ReactNode
  aside?: ReactNode
}) {
  return (
    <div className={`course-layout ${aside ? 'has-aside' : ''}`}>
      <CourseSidebar current={module} />
      <main className="course-main">{children}</main>
      {aside && <aside className="course-aside">{aside}</aside>}
    </div>
  )
}
