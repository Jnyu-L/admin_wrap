// 路由合并工具：将多个路由组扁平化为一个路由数组
import type { AppRouteObject } from '../types'

export function routeMerge(...routeGroups: AppRouteObject[][]): AppRouteObject[] {
  return routeGroups.flat()
}
