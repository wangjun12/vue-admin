<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Fold, Expand, HomeFilled, DataAnalysis, Grid,
  Lock, SetUp, Monitor, Document, TrendCharts,
  MagicStick, Menu as MenuIcon, Bell, FullScreen,
  Setting, UserFilled, RefreshRight, Close,
  List, Search, EditPen, Key, Tickets,
  ArrowDown
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const isCollapse = ref(false)

// 使用 el-tabs 的 editable 模式管理标签页，初始值跟随当前路由
const editableTabsValue = ref(route.path)

// 路由变化时同步标签激活值和菜单选中态
watch(() => route.path, (path) => {
  editableTabsValue.value = path
})

// ★ 首页常驻标签（固定在第一位，不可关闭）
const homeTab = { name: 'Home', title: '首页', path: '/home', closable: false, icon: HomeFilled }

// ★ 标签持久化：localStorage key
const TABS_STORAGE_KEY = 'visitedTabs'

// 从 localStorage 恢复标签列表（刷新后保留状态）
function loadStoredTabs(): Array<{ name: string; title: string; path: string; closable: boolean; icon: any }> {
  try {
    const raw = localStorage.getItem(TABS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((t: any) => t && typeof t.path === 'string' && typeof t.title === 'string')
  } catch {
    return []
  }
}

// 将当前标签列表写入 localStorage
function saveTabs() {
  try {
    localStorage.setItem(TABS_STORAGE_KEY, JSON.stringify(visitedViews.value))
  } catch {}
}

// 其他动态标签
const visitedViews = ref<Array<{
  name: string
  title: string
  path: string
  closable: boolean
  icon: any
}>>(loadStoredTabs())

const allTabs = computed(() => [homeTab, ...visitedViews.value])

const routeMenuMap: Record<string, { title: string; icon: any; parent?: string }> = {
  '/': { title: '首页', icon: HomeFilled },
  '/dashboard': { title: '数据大屏', icon: DataAnalysis },
  '/table/basic': { title: '基础表格', icon: List, parent: '超级表格' },
  '/table/search': { title: '搜索表格', icon: Search, parent: '超级表格' },
  '/table/editable': { title: '可编辑表格', icon: EditPen, parent: '超级表格' },
  '/permission/button': { title: '按钮权限', icon: Key, parent: '权限管理' },
  '/permission/page': { title: '页面权限', icon: Tickets, parent: '权限管理' },
  '/form': { title: '表单 Form', icon: Document },
  '/echarts': { title: 'ECharts', icon: TrendCharts },
  '/directive': { title: '自定义指令', icon: MagicStick },
  '/nested-menu': { title: '菜单嵌套', icon: Setting },
}

const parentMenuMap: Record<string, { title: string; icon: any }> = {
  '超级表格': { title: '超级表格', icon: Grid },
  '权限管理': { title: '权限管理', icon: Lock },
}

const breadcrumbs = computed(() => {
  const current = routeMenuMap[route.path]
  if (!current) return [{ title: '首页', icon: HomeFilled, path: '/' }]
  const crumbs: Array<{ title: string; icon: any; path?: string }> = [{ title: '首页', icon: HomeFilled, path: '/' }]
  if (current.parent && parentMenuMap[current.parent]) crumbs.push({ title: parentMenuMap[current.parent].title, icon: parentMenuMap[current.parent].icon })
  crumbs.push({ title: current.title, icon: current.icon })
  return crumbs
})

const menuList = [
  { icon: HomeFilled, title: '首页', path: '/home' },
  { icon: DataAnalysis, title: '数据大屏', path: '/dashboard' },
  { icon: Grid, title: '超级表格', children: [
    { icon: List, title: '基础表格', path: '/table/basic' },
    { icon: Search, title: '搜索表格', path: '/table/search' },
    { icon: EditPen, title: '可编辑表格', path: '/table/editable' },
  ]},
  { icon: Lock, title: '权限管理', children: [
    { icon: Key, title: '按钮权限', path: '/permission/button' },
    { icon: Tickets, title: '页面权限', path: '/permission/page' },
  ]},
  { icon: SetUp, title: '常用组件', children: [] },
  { icon: Monitor, title: 'Dashboard', children: [] },
  { icon: Document, title: '表单 Form', path: '/form' },
  { icon: TrendCharts, title: 'ECharts', path: '/echarts' },
  { icon: MagicStick, title: '自定义指令', path: '/directive' },
  { icon: Setting, title: '菜单嵌套', path: '/nested-menu' },
]

function toggleSidebar() { isCollapse.value = !isCollapse.value }
function handleMenuSelect(path: string) {
  if (path !== '/home') {
    const exists = visitedViews.value.find(v => v.path === path)
    if (!exists) {
      const menu = routeMenuMap[path]
      if (menu) {
        visitedViews.value.push({
          name: menu.title,
          title: menu.title,
          path: path,
          closable: true,
          icon: menu.icon
        })
        saveTabs()
      }
    }
  }
  editableTabsValue.value = path
  router.push(path)
}
function handleBreadcrumbClick(crumb: { path?: string }) { if (crumb.path) router.push(crumb.path) }
function handleTabClick(ctx: any) {
  const path = typeof ctx === 'string' ? ctx : (ctx?.paneName || ctx?.props?.name || ctx)
  if (path && path !== route.path) router.push(path as string)
}
function handleTabRemove(targetName: string) {
  const index = visitedViews.value.findIndex(v => v.path === targetName)
  if (index > -1 && visitedViews.value[index].closable !== false) {
    visitedViews.value.splice(index, 1)
    saveTabs()
    if (targetName === editableTabsValue.value) {
      const last = visitedViews.value.length > 0 ? visitedViews.value[visitedViews.value.length - 1] : null
      editableTabsValue.value = last?.path || '/home'
      router.push(editableTabsValue.value)
    }
  }
}
function refreshPage() { location.reload() }
function maximizeWindow() {}
function closeCurrentTab() { if (visitedViews.value.length > 0) handleTabRemove(editableTabsValue.value) }
function closeLeftTabs() { const idx = visitedViews.value.findIndex(v => v.path === editableTabsValue.value); if (idx > 0) { visitedViews.value.splice(0, idx); saveTabs() } }
function closeRightTabs() { const idx = visitedViews.value.findIndex(v => v.path === editableTabsValue.value); if (idx >= 0 && idx < visitedViews.value.length - 1) { visitedViews.value.splice(idx + 1); saveTabs() } }
function closeOtherTabs() { visitedViews.value = []; saveTabs() }
function closeAllTabs() { visitedViews.value = []; editableTabsValue.value = '/home'; saveTabs(); router.push('/home') }
</script>

<template>
  <div class="admin-layout">
    <aside class="sidebar" :class="{ collapsed: isCollapse }">
      <div class="logo-area"><span class="logo-icon">V</span><transition name="fade"><span v-show="!isCollapse" class="logo-text">Geeker Admin</span></transition></div>
      <div class="menu-scroll-wrapper">
        <el-menu :default-active="editableTabsValue" :collapse="isCollapse" :collapse-transition="false"
          background-color="#ffffff" text-color="#333333" active-text-color="#13c2c2"
          @select="handleMenuSelect">
          <template v-for="(item, idx) in menuList" :key="idx">
            <el-sub-menu v-if="item.children?.length" :index="item.title">
              <!-- ★ FIX1: 子菜单标题 - 图标+文字 -->
              <template #title><el-icon><component :is="item.icon" /></el-icon><span>{{ item.title }}</span></template>
              <!-- ★ FIX2: 子菜单项 - 图标+文字 -->
              <el-menu-item v-for="child in item.children" :key="child.path" :index="child.path">
                <el-icon v-if="child.icon"><component :is="child.icon" /></el-icon><span>{{ child.title }}</span>
              </el-menu-item>
            </el-sub-menu>
            <!-- ★ FIX3: 叶子菜单项 - 图标+文字 -->
            <el-menu-item v-else :index="item.path || item.title">
              <el-icon><component :is="item.icon" /></el-icon>
              <template #title>{{ item.title }}</template>
            </el-menu-item>
          </template>
        </el-menu>
      </div>
    </aside>

    <div class="main-area">
      <header class="header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="toggleSidebar"><Fold v-if="!isCollapse" /><Expand v-else /></el-icon>
          <!-- ★ FIX4: 面包屑 - 图标+文字 -->
          <el-breadcrumb separator=">" class="header-breadcrumb">
            <el-breadcrumb-item v-for="(crumb, bIdx) in breadcrumbs" :key="bIdx"
              :class="{ 'is-current': !crumb.path || crumb.path === route.path }"
              @click="handleBreadcrumbClick(crumb)">
              <el-icon class="breadcrumb-icon"><component :is="crumb.icon" /></el-icon>{{ crumb.title }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-tooltip content="全屏"><el-icon class="tool-icon"><FullScreen /></el-icon></el-tooltip>
          <el-badge :value="3" :max="99"><el-icon class="tool-icon"><Bell /></el-icon></el-badge>
          <el-dropdown trigger="click">
            <div class="user-info"><el-avatar :size="28" style="background-color:#13c2c2;color:#fff">G</el-avatar><span class="username">Geeker</span></div>
            <template #dropdown><el-dropdown-menu><el-dropdown-item>个人中心</el-dropdown-item><el-dropdown-item divided>退出登录</el-dropdown-item></el-dropdown-menu></template>
          </el-dropdown>
        </div>
      </header>

      <!-- el-tabs 标签页栏（匹配 tab3.png：激活线在底部） -->
      <div class="tabs-bar">
        <el-tabs v-model="editableTabsValue" type="card" @tab-click="handleTabClick" @tab-remove="handleTabRemove" class="admin-tabs">
          <!-- 首页常驻标签：图标+文字 -->
          <el-tab-pane :label="' '" :name="homeTab.path" :closable="false" class="home-tab-pane">
            <template #label>
              <span class="tab-label-with-icon">
                <el-icon class="tab-icon"><HomeFilled /></el-icon> 首页
              </span>
            </template>
          </el-tab-pane>
          <!-- ★ FIX5: 动态标签 - 图标+文字+关闭按钮 -->
          <el-tab-pane v-for="tab in visitedViews" :key="tab.path"
            :name="tab.path" :closable="false" class="dynamic-tab-pane">
            <template #label>
              <span class="tab-label-with-icon">
                <el-icon class="tab-icon"><component :is="tab.icon" /></el-icon> {{ tab.title }}
                <el-icon v-if="tab.path === editableTabsValue" class="tab-close-icon" @click.stop="handleTabRemove(tab.path)"><Close /></el-icon>
              </span>
            </template>
          </el-tab-pane>
        </el-tabs>
        <el-dropdown trigger="click" class="tabs-more-dropdown">
          <span class="more-trigger"><el-icon><ArrowDown /></el-icon></span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="refreshPage"><el-icon><RefreshRight /></el-icon> 刷新</el-dropdown-item>
              <el-dropdown-item @click="maximizeWindow" class="highlight-item"><el-icon><FullScreen /></el-icon> 最大化</el-dropdown-item>
              <el-dropdown-item divided @click="closeCurrentTab"><el-icon><Close /></el-icon> 关闭当前</el-dropdown-item>
              <el-dropdown-item @click="closeLeftTabs"><el-icon><ArrowDown /></el-icon> 关闭左侧</el-dropdown-item>
              <el-dropdown-item @click="closeRightTabs"><el-icon><ArrowDown /></el-icon> 关闭右侧</el-dropdown-item>
              <el-dropdown-item divided @click="closeOtherTabs"><el-icon><Close /></el-icon> 关闭其它</el-dropdown-item>
              <el-dropdown-item @click="closeAllTabs"><el-icon><Close /></el-icon> 关闭所有</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <main class="content-area"><RouterView v-slot="{ Component }"><component :is="Component" /></RouterView></main>
      <footer class="footer">2023 © Geeker-Admin by Geeker Technology.</footer>
    </div>
  </div>
</template>

<style scoped>
.admin-layout{display:flex;width:100%;height:100vh;overflow:hidden;background:#f0f2f5}
.sidebar{width:220px;height:100vh;background:#fff;border-right:1px solid #e8e8e8;flex-shrink:0;display:flex;flex-direction:column;overflow:hidden}
.sidebar.collapsed{width:64px}.sidebar:not(.no-transition){transition:width .18s ease-out}
.logo-area{height:56px;display:flex;align-items:center;justify-content:center;gap:10px;padding:0 16px;border-bottom:1px solid #f0f0f0;flex-shrink:0;background:#fff}
.logo-icon{width:32px;height:32px;background:linear-gradient(135deg,#13c2c2,#36cfc9);color:#fff;font-size:20px;font-weight:bold;border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.logo-text{font-size:16px;font-weight:700;color:#333;white-space:nowrap;letter-spacing:1px}
.fade-enter-active,.fade-leave-active{transition:opacity .12s ease}.fade-enter-from,.fade-leave-to{opacity:0}
.menu-scroll-wrapper{flex:1;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none}
.menu-scroll-wrapper::-webkit-scrollbar{display:none}
.menu-scroll-wrapper :deep(.el-menu){border-right:none;padding:8px 0;background:transparent}
.menu-scroll-wrapper :deep(.el-menu-item),.menu-scroll-wrapper :deep(.el-sub-menu__title){height:44px;line-height:44px;margin:2px 10px;border-radius:6px;color:#333}
.menu-scroll-wrapper :deep(.el-menu-item:hover),.menu-scroll-wrapper :deep(.el-sub-menu__title:hover){background:#f5f7fa;color:#13c2c2}
.menu-scroll-wrapper :deep(.el-menu-item.is-active){background:#e6fffb;color:#13c2c2;font-weight:600;border-left:3px solid #13c2c2;border-radius:4px 6px 6px 4px;padding-left:calc(1rem - 3px)}
.menu-scroll-wrapper :deep(.el-sub-menu .el-menu-item){padding-left:48px;min-width:auto;height:40px;line-height:40px;margin:1px 10px;border-radius:4px}
.menu-scroll-wrapper :deep(.el-sub-menu .el-menu-item:hover){background:#f5f7fa;color:#13c2c2}
.menu-scroll-wrapper :deep(.el-sub-menu .el-menu-item.is-active){background:#e6fffb;color:#13c2c2;border-left:3px solid #13c2c2;border-radius:4px;padding-left:calc(48px - 3px)}
.menu-scroll-wrapper :deep(.el-sub-menu__icon-arrow){color:#999}
.menu-scroll-wrapper :deep(.el-sub-menu .el-menu--inline),.menu-scroll-wrapper :deep(.el-sub-menu .el-collapse-transition){transition:none!important}
.main-area{flex:1;display:flex;flex-direction:column;min-width:0;overflow:hidden}
.header{height:56px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 20px;box-shadow:0 1px 4px rgba(0,21,41,.08);z-index:10;flex-shrink:0}
.header-left{display:flex;align-items:center;gap:12px;min-width:0;flex:1}
.collapse-btn{font-size:20px;cursor:pointer;color:#333;transition:color .15s;flex-shrink:0}.collapse-btn:hover{color:#13c2c2}
.header-breadcrumb{flex:1;min-width:0}
.header-breadcrumb :deep(.el-breadcrumb){font-size:14px;line-height:20px}
.header-breadcrumb :deep(.el-breadcrumb__item){display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:#333;transition:color .15s;font-weight:600}
.header-breadcrumb :deep(.el-breadcrumb__item:hover){color:#13c2c2}
.header-breadcrumb :deep(.el-breadcrumb__item.is-current){color:#222;font-weight:700;cursor:default}
.header-breadcrumb :deep(.el-breadcrumb__separator){color:#999;margin:0 2px}
.breadcrumb-icon{font-size:16px;vertical-align:middle;display:inline-flex;align-items:center;justify-content:center}
.header-right{display:flex;align-items:center;gap:18px;flex-shrink:0}
.tool-icon{font-size:18px;color:#666;cursor:pointer;transition:color .15s}.tool-icon:hover{color:#13c2c2}
.user-info{display:flex;align-items:center;gap:8px;cursor:pointer}.username{font-size:14px;color:#333;font-weight:500}

/* ====== el-tabs 标签页栏（完全匹配 tab4.png 样式）====== */
.tabs-bar{height:40px;background:#fff;display:flex;align-items:flex-end;padding:0;border-bottom:1px solid #e8e8e8;flex-shrink:0}
.admin-tabs{flex:1;--el-tabs-header-height:40px;min-width:0}
.admin-tabs :deep(.el-tabs__header){margin:0;border-bottom:none;height:40px;background:#fff}
.admin-tabs :deep(.el-tabs__nav-wrap){margin-bottom:0}
/* ★ 隐藏默认底部激活条，用卡片形态代替 */
.admin-tabs :deep(.el-tabs__active-bar){display:none!important}
/* 标签项基础样式 */
.admin-tabs :deep(.el-tabs__item){
  height:38px;line-height:38px;padding:0 16px;margin-top:2px;
  border:none!important;border-radius:3px 3px 0 0!important;
  background:transparent!important;color:#666;font-size:13px;transition:all .15s;
  position:relative;
}
.admin-tabs :deep(.el-tabs__item:hover){color:#333;background:#f5f5f5!important}
/* ★ 激活态（匹配 tab4.png）：卡片式白色背景 + 边框 + 无下划线 */
.admin-tabs :deep(.el-tabs__item.is-active){
  color:#333;font-weight:600;background:#fff!important;
  border:1px solid #e8e8e8!important;border-bottom:1px solid #fff!important;
  margin-bottom:-1px;z-index:1;
}

.tab-label-with-icon{
  display:inline-flex;align-items:center;gap:5px;vertical-align:middle;
}
.tab-icon{font-size:14px;vertical-align:middle}
.tab-close-icon{
  font-size:11px;margin-left:2px;border-radius:50%;padding:1px;
  color:#ccc;transition:all .15s;vertical-align:middle;
}
.tab-close-icon:hover{background:#ddd;color:#333}

.tabs-more-dropdown{flex-shrink:0;padding:0 12px;cursor:pointer;display:flex;align-items:center;height:40px;color:#999;transition:color .15s}
.tabs-more-dropdown:hover{color:#13c2c2}
.more-trigger{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:4px}
.more-trigger:hover{background:#f0f0f0}
.highlight-item{color:#13c2c2!important;font-weight:600}

.content-area{flex:1;overflow-y:auto;padding:20px;background:#f0f2f5}
.content-area::-webkit-scrollbar{width:6px}.content-area::-webkit-scrollbar-thumb{background:#ccc;border-radius:3px}
.footer{text-align:center;padding:12px 0;font-size:13px;color:#aaa;background:#f0f2f5;flex-shrink:0}
</style>
