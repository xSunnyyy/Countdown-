import type { ReactNode } from 'react'
import { Navigation } from './Navigation'

interface LayoutProps {
  children: ReactNode
  /** Detail screens render their own full-bleed chrome and hide the bottom nav. */
  hideNav?: boolean
}

export function Layout({ children, hideNav = false }: LayoutProps) {
  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col">
      <main className={hideNav ? '' : 'flex-1 pb-28'}>{children}</main>
      {!hideNav && <Navigation />}
    </div>
  )
}
