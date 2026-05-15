// 认证路由：以 AuthLayout 为壳层，经 RedirectGuard 防止已登录用户再次访问登录页
import { AuthLayout } from '../layouts'
import { RedirectGuard } from '../guards'
import type { AppRouteObject } from '../types'

export const authRoutes: AppRouteObject = {
  path: '/login',
  element: (
    <RedirectGuard>
      <AuthLayout />
    </RedirectGuard>
  ),
  children: [],
}
