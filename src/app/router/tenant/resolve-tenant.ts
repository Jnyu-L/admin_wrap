// 租户解析器：从 JWT token 的 payload 中提取租户信息，解析失败返回 null
import type { Tenant } from './tenant.types'

export function resolveTenant(): Tenant | null {
  const token = localStorage.getItem('token')
  if (!token) return null

  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return {
      id: payload.tenant_id ?? '',
      name: payload.tenant_name ?? '',
      code: payload.tenant_code ?? '',
      plan: payload.tenant_plan ?? 'free',
      features: payload.tenant_features ?? [],
    }
  } catch {
    return null
  }
}
