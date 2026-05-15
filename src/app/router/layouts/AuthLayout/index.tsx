// 认证页运行壳层：简洁居中容器，无 Sidebar，内嵌 Suspense 支持 Lazy Loading
import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { PageLoading } from '@/shared/components/ui/page-loading'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/20">
      <Suspense fallback={<PageLoading />}>
        <Outlet />
      </Suspense>
    </div>
  )
}
