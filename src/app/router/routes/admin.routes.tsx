// 管理后台路由：以 AdminLayout 为壳层，经 AuthGuard + TenantGuard 守卫后渲染业务页面
import { AdminLayout } from '../layouts'
import { AuthGuard, TenantGuard } from '../guards'
import type { AppRouteObject } from '../types'

export const adminRoutes: AppRouteObject = {
  path: '/',
  element: (
    <AuthGuard>
      <TenantGuard>
        <AdminLayout />
      </TenantGuard>
    </AuthGuard>
  ),
  children: [
    {
      index: true,
      element: (
        <div className="flex items-center justify-center h-full">
          <h1 className="text-3xl font-bold">Admin Wrap</h1>
        </div>
      ),
    },
  ],
}
