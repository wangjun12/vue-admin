import type { App, Directive, DirectiveBinding } from 'vue'
import { usePermissionStore } from '@/stores/permission'

/**
 * v-auth 权限指令
 * 用法：
 *   v-auth="'add'"           — 单个权限，有则显示
 *   v-auth="['add','edit']"  — 多个权限，任一匹配则显示
 */
const authDirective: Directive<HTMLElement, string | string[]> = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    const permissionStore = usePermissionStore()
    const value = binding.value
    if (!permissionStore.hasPermission(value)) {
      el.parentNode?.removeChild(el)
    }
  },
}

export function setupAuthDirective(app: App) {
  app.directive('auth', authDirective)
}

export default authDirective
