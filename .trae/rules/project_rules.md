# Project Rules — admin_wrap

## 项目概述

React + TypeScript 学习项目，学习 Feature-Based 业务分层架构和 TDD 流程。

## 当前状态

项目骨架 + Router 系统 + Layout 壳层已完成。build/test/lint 均通过。

### 已完成

- ✅ 目录结构调整：shadcn/ui 归位到 shared/、入口文件迁移到 app/、shared 层完善（api/config/types）
- ✅ Router 系统（完整自治内核，7 个子系统）：
  - `layouts/` — AdminLayout（Sidebar+Header+Breadcrumb+Content）/ AuthLayout（简洁容器）
  - `routes/` — admin / auth / embed / 404 兜底，通过 routeMerge 聚合
  - `guards/` — auth / permission / redirect / tenant 四层守卫已接入路由树
  - `mode/` — 运行模式检测（full / embed，通过 URL 参数或 iframe 上下文）
  - `tenant/` — 多租户解析（从 JWT token 提取租户信息）
  - `utils/` — 路由加工厂（routeMerge / routeFilter / permissionMatch）
  - ErrorBoundary（路由级错误边界）+ Suspense（Lazy Loading 支持）
- ✅ E2E 独立目录（e2e/ 下含 playwright.config.ts、tests/fixtures/mocks/utils）
- ✅ features/auth/ 占位结构（8 个子目录）
- ✅ 所有 router 文件已添加一行注释说明用途

### 关键架构决策（已确认）

1. **Router = 应用内核**：不是页面列表，而是业务运行控制中心
2. **Feature Ownership**：路由由 feature 自己定义，app/router 只拼装不定义
3. **Layout = Runtime Shell**：属于 router 子系统，不是通用 UI 组件
4. **Guard = Router Middleware**：运行时逻辑，不是 React 组件
5. **内聚 > 分层**：Router 拥有自己需要的一切（layouts/guards/mode/tenant/utils），对外只暴露 index.tsx

### 下一步

4. Provider 聚合（providers.tsx）
5. 引入 @tanstack/react-query（Query 基础设施）
6. 可测试基础（MSW server、renderWithProviders）
7. 用 Auth 模块 TDD 开发验证完整链路

## 技术栈

- 构建工具：Vite
- 框架：React + TypeScript
- 状态管理：Zustand
- UI 组件库：shadcn/ui + Tailwind CSS
- 路由：React Router v7
- HTTP 客户端：axios
- 服务端状态：@tanstack/react-query（待引入）
- 单元测试：Vitest + React Testing Library
- E2E 测试：Playwright
- API Mock：msw

## 最终目录结构

```
src/
├── app/                                # 应用入口层
│   ├── main.tsx                        # 入口（挂载 Provider）
│   ├── App.tsx                         # 根组件（RouterProvider）
│   ├── providers.tsx                   # Provider 聚合（QueryClient 等）
│   └── router/                         # 路由系统（应用内核，完整自治）
│       ├── index.tsx                   # createBrowserRouter + ErrorBoundary
│       ├── error-boundary.tsx          # 路由级错误边界
│       ├── types.ts                    # 路由类型（RouteMeta、AppRouteObject）
│       ├── layouts/                    # Runtime Shell（运行环境壳层）
│       │   ├── AdminLayout/
│       │   │   └── index.tsx           # 管理后台壳层（Sidebar/Header/Breadcrumb/Content）
│       │   ├── AuthLayout/
│       │   │   └── index.tsx           # 认证页壳层（简洁容器）
│       │   └── index.ts
│       ├── routes/                     # 路由表拆分（防巨石文件）
│       │   ├── admin.routes.tsx        # AdminLayout + AuthGuard + TenantGuard
│       │   ├── auth.routes.tsx         # AuthLayout + RedirectGuard
│       │   ├── embed.routes.tsx        # 嵌入式页面（无 Layout）
│       │   ├── not-found.tsx           # 404 兜底
│       │   └── index.tsx               # routeMerge 聚合
│       ├── guards/                     # 路由守卫（运行时中间件）
│       │   ├── auth.guard.tsx          # 认证守卫
│       │   ├── permission.guard.tsx    # 权限守卫
│       │   ├── redirect.guard.tsx      # 重定向守卫
│       │   ├── tenant.guard.tsx        # 租户守卫
│       │   └── index.ts
│       ├── mode/                       # 运行模式系统
│       │   ├── mode.types.ts           # AppMode = 'full' | 'embed'
│       │   ├── detect-mode.ts          # 检测当前运行模式
│       │   └── index.ts
│       ├── tenant/                     # 多租户系统
│       │   ├── tenant.types.ts         # Tenant 数据结构
│       │   ├── resolve-tenant.ts       # 从 token 解析租户
│       │   └── index.ts
│       └── utils/                      # 路由加工厂
│           ├── route-merge.ts          # 合并 feature routes
│           ├── route-filter.ts         # 根据权限过滤路由
│           ├── permission-match.ts     # 权限匹配
│           └── index.ts
│
├── features/                           # 功能模块（每个模块完全自治）
│   └── [feature-name]/
│       ├── index.ts                    # Feature Public API（统一导出，外部唯一入口）
│       ├── routes/                     # Feature 自己定义路由（ownership）
│       │   └── [feature]Routes.tsx
│       ├── pages/                      # 页面级组件（路由对应）
│       ├── components/                 # UI 组件（测试紧跟源码）
│       │   ├── SomeComponent.tsx
│       │   └── SomeComponent.test.tsx
│       ├── hooks/                      # 业务 Hooks（编排层）
│       │   ├── useXxx.ts
│       │   └── useXxx.test.ts
│       ├── services/                   # 业务聚合层
│       │   ├── xxxService.ts
│       │   └── xxxService.test.ts
│       ├── store/                      # Zustand 状态
│       │   ├── xxxStore.ts
│       │   └── xxxStore.test.ts
│       └── types/                      # 模块私有类型
│           └── xxx.types.ts
│
├── shared/                             # 共享层
│   ├── api/                            # API 基础设施（只管 HTTP 请求）
│   │   ├── index.ts                    # 统一导出
│   │   ├── client.ts                   # axios 实例创建
│   │   ├── interceptors.ts             # 拦截器（token、refresh、retry、error normalize）
│   │   ├── request.ts                  # 封装后的请求方法
│   │   └── types.ts                    # API 通用类型（ApiResponse<T>、PaginatedResponse<T>）
│   ├── components/
│   │   └── ui/                         # shadcn/ui 组件
│   ├── config/                         # 应用配置
│   │   ├── index.ts                    # 统一导出
│   │   ├── env.ts                      # 环境变量
│   │   └── app.ts                      # 应用配置（name、feature flag）
│   ├── hooks/                          # 通用 Hooks
│   ├── lib/                            # 工具函数
│   │   └── utils.ts
│   └── types/                          # 全局共享类型
│       ├── index.ts                    # 统一导出
│       ├── api.ts                      # API 公共类型
│       ├── common.ts                   # 通用工具类型
│       └── user.ts                     # 跨模块共享领域类型
│
├── test/                               # Vitest 单元测试工具
│   ├── setup.ts                        # 全局 setup（jest-dom 等）
│   ├── msw-server.ts                   # MSW server 配置
│   └── test-utils.tsx                  # renderWithProviders 等工具
│
├── index.css                           # 全局样式（Tailwind）
└── vite-env.d.ts                       # Vite 类型声明

e2e/                                    # E2E 测试（独立系统，不属于 src）
├── tests/
├── fixtures/
├── mocks/
├── utils/
└── playwright.config.ts
```

## 核心架构规则

### API vs Service 分层（关键）

```
shared/api/          → 纯 HTTP 请求基础设施，只管发请求收响应
features/*/services/ → 业务聚合层，做数据转换、多接口聚合、DTO 处理

调用链示例：
Hook → authService.getCurrentUser() → api.getUserApi()
         ↑ 业务聚合、DTO 转换          ↑ 只管发请求

authService.getCurrentUser() 可能：
- 调用 getUserApi() 获取用户数据
- 调用 getPermissionsApi() 获取权限
- 聚合两个接口的数据
- 转换 DTO 为前端友好的格式
```

### 四层结构与依赖方向

1. **Components（表现层）**：纯 UI 渲染，不包含业务逻辑
2. **Hooks（业务编排层）**：组合 Service 和 Store，封装业务流程
3. **Store（状态层）**：Zustand store，只管理状态，不放业务逻辑
4. **Services（业务聚合层）**：数据转换、多接口聚合、DTO 处理
5. **shared/api（请求层）**：纯 HTTP 请求，不关心业务

```
依赖方向（严格单向，绝不反向）：

Component → Hook → Service → shared/api
                  ↕
                Store

❌ 禁止：Component 直接调用 Service 或 Store
❌ 禁止：Service 直接操作 Store
❌ 禁止：Service 直接知道 Hook
❌ 禁止：shared/api 知道任何业务逻辑
```

### Feature Public API

```typescript
// features/auth/index.ts — 外部唯一入口
export { default as LoginPage } from "./pages/LoginPage"
export { useAuth } from "./hooks/useAuth"
export type { User, LoginRequest } from "./types/auth.types"

// 外部导入（✅ 正确）：
import { LoginPage, useAuth } from "@/features/auth"

// 外部导入（❌ 禁止）：
import { LoginPage } from "@/features/auth/pages/LoginPage"
```

### Feature Routes 自治

```typescript
// features/auth/routes/authRoutes.tsx — feature 自己维护路由
export const authRoutes = [{ path: "/login", element: <LoginPage /> }]

// app/router/routes.tsx — 根路由只负责聚合
import { authRoutes } from "@/features/auth"
export const routes = [...authRoutes, ...userRoutes, ...dashboardRoutes]
```

### 数据流

```
用户操作 → Component → Hook → Service → shared/api → 后端
                        ↕
                      Store（状态更新后触发组件重渲染）
```

## TDD 开发流程

### 红-绿-重构

1. 🔴 Red：先写失败测试
2. 🟢 Green：写最少的代码让测试通过
3. 🔵 Refactor：重构代码，确保测试仍通过

### 每个功能的开发顺序

1. 写 Store 测试 → 实现 Store
2. 写 Service 测试 → 实现 Service
3. 写 Hook 测试 → 实现 Hook
4. 写 Component 测试 → 实现 Component
5. 审查并重构
6. 写 E2E 测试验证完整流程

### 各层测试策略

- **Store 测试**：纯函数测试，不需要 Mock
- **Service 测试**：Mock shared/api，验证业务逻辑、数据转换
- **Hook 测试**：Mock Service 层，验证状态变化和调用流程
- **Component 测试**：Mock Hook 层，测试 UI 渲染和用户交互
- **E2E 测试**：覆盖关键用户流程，数量少但价值高
- **测试文件紧跟源码**：`LoginForm.test.tsx` 放在 `LoginForm.tsx` 旁边

## 编码规范

- 不添加注释（除非被要求）
- 使用函数式组件和 Hooks
- 使用 TypeScript 严格模式
- 组件文件使用 PascalCase（如 LoginForm.tsx）
- Hook 文件使用 camelCase（如 useAuth.ts）
- Service 文件使用 camelCase（如 authService.ts）
- Store 文件使用 camelCase（如 authStore.ts）
- 类型文件使用 camelCase + .types 后缀（如 auth.types.ts）

## 运行命令

- 开发服务器：`npm run dev`
- 运行单元测试：`npm run test`
- 运行单元测试（watch 模式）：`npm run test:watch`
- 运行 E2E 测试：`npm run test:e2e`
- 构建项目：`npm run build`
- 代码检查：`npm run lint`

## 待办事项（按顺序）

1. ~~调整实际目录结构为最终版（清理旧目录、创建新目录、修正 shadcn 位置）~~ ✅
2. ~~Router 分层（app/router/ 配置 React Router v7）~~ ✅
3. ~~Layout 架构（AdminLayout、AuthLayout）~~ ✅
4. ~~Router 完善化（Guards 接入路由树、utils 接入、404 兜底、ErrorBoundary、注释）~~ ✅
5. Provider 聚合（providers.tsx）
6. 引入 @tanstack/react-query（Query 基础设施）
7. 可测试基础（MSW server、renderWithProviders）
8. 用 Auth 模块 TDD 开发验证完整链路
