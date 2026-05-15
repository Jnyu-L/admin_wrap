// 租户守卫：检查租户是否有效，实现多客户数据隔离（待 Auth 模块完善后填充逻辑）
import type { ReactNode } from 'react'

interface TenantGuardProps {
  children: ReactNode
}

export function TenantGuard({ children }: TenantGuardProps) {
  return <>{children}</>
}
