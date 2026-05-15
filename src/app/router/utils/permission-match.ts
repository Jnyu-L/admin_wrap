// 权限匹配工具：判断用户权限是否满足要求（OR 逻辑，满足任一即可）
export function permissionMatch(
  required: string[],
  userPermissions: string[],
): boolean {
  if (required.length === 0) return true
  return required.some((p) => userPermissions.includes(p))
}
