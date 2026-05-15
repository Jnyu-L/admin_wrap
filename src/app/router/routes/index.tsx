// 路由表聚合：将各域路由通过 routeMerge 合并为最终路由树，并追加 404 兜底
import { authRoutes } from './auth.routes'
import { adminRoutes } from './admin.routes'
import { embedRoutes } from './embed.routes'
import { NotFoundPage } from './not-found'
import { routeMerge } from '../utils'
import type { AppRouteObject } from '../types'

const notFoundRoute: AppRouteObject = {
  path: '*',
  element: <NotFoundPage />,
}

export const routes: AppRouteObject[] = routeMerge(
  embedRoutes,
  [authRoutes],
  [adminRoutes],
  [notFoundRoute],
)
