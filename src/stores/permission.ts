import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePermissionStore = defineStore('permission', () => {
  // 当前用户权限列表
  const permissions = ref<string[]>([])

  // 设置权限
  function setPermissions(perms: string[]) {
    permissions.value = perms
  }

  // 检查是否有某个权限
  function hasPermission(perm: string | string[]): boolean {
    if (Array.isArray(perm)) {
      return perm.some(p => permissions.value.includes(p))
    }
    return permissions.value.includes(perm)
  }

  // 获取权限列表的 JSON 字符串（用于展示）
  const permissionsJson = computed(() =>
    JSON.stringify(permissions.value.map(p => `"${p}"`))
  )

  return {
    permissions,
    setPermissions,
    hasPermission,
    permissionsJson,
  }
})
