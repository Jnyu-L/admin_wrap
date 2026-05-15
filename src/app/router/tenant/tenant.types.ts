// 租户数据结构：包含租户 ID、名称、编码、套餐计划及可用功能列表
export interface Tenant {
  id: string
  name: string
  code: string
  plan: string
  features: string[]
}
