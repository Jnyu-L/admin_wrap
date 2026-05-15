// 路由类型定义：RouteMeta 驱动菜单/权限/缓存，AppRouteObject 扩展 React Router 的 RouteObject
import type { RouteObject } from 'react-router'

export interface RouteMeta {
  title?: string
  icon?: string
  order?: number
  requiresAuth?: boolean
  permissions?: string[]
  keepAlive?: boolean
}

export type AppRouteObject = RouteObject & {
  meta?: RouteMeta
}
