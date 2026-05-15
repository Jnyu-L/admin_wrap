// 重定向守卫：已登录用户访问 /login 时自动跳转首页，避免重复登录
import { Navigate, useLocation } from 'react-router'
import type { ReactNode } from 'react'

interface RedirectGuardProps {
  children: ReactNode
}

export function RedirectGuard({ children }: RedirectGuardProps) {
  const token = localStorage.getItem('token')
  const location = useLocation()

  if (token && location.pathname === '/login') {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
