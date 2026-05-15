// 权限守卫：根据用户权限控制路由访问（待 Auth 模块完善后填充逻辑）
import type { ReactNode } from 'react'

interface PermissionGuardProps {
  children: ReactNode
  permissions?: string[]
}

export function PermissionGuard({ children }: PermissionGuardProps) {
  return <>{children}</>
}
