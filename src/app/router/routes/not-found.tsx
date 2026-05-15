// 404 兜底页：未匹配到任何路由时重定向到首页
import { Navigate } from 'react-router'

export function NotFoundPage() {
  return <Navigate to="/" replace />
}
