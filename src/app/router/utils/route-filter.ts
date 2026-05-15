// 路由过滤工具：根据用户权限递归过滤路由树，剔除无权限访问的路由
import type { AppRouteObject } from '../types'

export function routeFilter(
  routes: AppRouteObject[],
  permissions: string[],
): AppRouteObject[] {
  return routes
    .filter((route) => {
      const required = route.meta?.permissions
      if (!required || required.length === 0) return true
      return required.some((p) => permissions.includes(p))
    })
    .map((route) => {
      if (!route.children) return route
      return {
        ...route,
        children: routeFilter(route.children, permissions),
      }
    })
}
