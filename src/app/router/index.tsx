// 路由系统入口：创建 BrowserRouter 并包裹全局 ErrorBoundary
import { createBrowserRouter } from 'react-router'
import { routes } from './routes'
import { ErrorBoundary } from './error-boundary'

export const router = createBrowserRouter([
  {
    element: <ErrorBoundary />,
    children: routes,
  },
])
