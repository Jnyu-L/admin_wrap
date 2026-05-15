// 管理后台运行壳层：承载 Sidebar、Header、Breadcrumb、Content，内嵌 Suspense 支持 Lazy Loading
import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { PageLoading } from '@/shared/components/ui/page-loading'

export function AdminLayout() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">Sidebar</p>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b flex items-center px-6">
          <p className="text-sm text-muted-foreground">Header</p>
        </header>
        <nav className="px-6 py-2 border-b">
          <p className="text-xs text-muted-foreground">Breadcrumb</p>
        </nav>
        <main className="flex-1 p-6">
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
