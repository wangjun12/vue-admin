import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import App from './App.vue'
import router from './router'
import { usePermissionStore } from './stores/permission'
import { setupAuthDirective } from '@/directives/auth'

const app = createApp(App)

// 注册所有 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus, { size: 'default' })

// 初始化权限 Store
const permissionStore = usePermissionStore()
permissionStore.setPermissions(['add', 'edit', 'delete', 'import', 'export'])

// 设置 v-auth 指令
setupAuthDirective(app)

app.mount('#app')
