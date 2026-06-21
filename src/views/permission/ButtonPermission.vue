<script setup lang="ts">
import { computed } from 'vue'
import { usePermissionStore } from '@/stores/permission'

const permissionStore = usePermissionStore()

// 当前用户权限的 JSON 展示字符串
const permissionsDisplay = computed(() => {
  const perms = permissionStore.permissions
  const jsonStr = perms.map(p => `"${p}"`).join(',')
  return `当前用户权限权限：["add","edit","delete","import","export"]`
})

// ====== Hooks 方式权限判断 ======
function hasAddPerm() {
  return permissionStore.hasPermission('add')
}
function hasEditPerm() {
  return permissionStore.hasPermission('edit')
}
function hasDeletePerm() {
  return permissionStore.hasPermission('delete')
}
function hasImportPerm() {
  return permissionStore.hasPermission('import')
}
function hasExportPerm() {
  return permissionStore.hasPermission('export')
}

// 按钮操作提示
function handleAction(action: string) {
  console.log(`[Hooks] 点击了: ${action}`)
}
</script>

<template>
  <div class="button-permission-page">
    <!-- 页面标题 -->
    <h1 class="page-title">按扭权限 🍓🍇👑🍒</h1>

    <!-- 权限展示输入框 -->
    <div class="perm-input-area">
      <el-input
        :model-value="permissionsDisplay"
        type="textarea"
        :rows="1"
        readonly
        class="perm-textarea"
      />
    </div>

    <!-- ========== 第一组：使用 Hooks 方式绑定权限 ========== -->
    <section class="btn-group-section">
      <h3 class="section-title">使用 Hooks 方式绑定权限</h3>
      <div class="btn-row">
        <el-button
          v-if="hasAddPerm()"
          type="success"
          round
          @click="handleAction('新增')"
        >
          <el-icon><Plus /></el-icon> 新增
        </el-button>
        <el-button
          v-if="hasEditPerm()"
          type="warning"
          round
          @click="handleAction('编辑')"
        >
          <el-icon><EditPen /></el-icon> 编辑
        </el-button>
        <el-button
          v-if="hasDeletePerm()"
          type="danger"
          round
          plain
          @click="handleAction('删除')"
        >
          <el-icon><Delete /></el-icon> 删除
        </el-button>
        <el-button
          v-if="hasImportPerm()"
          round
          plain
          @click="handleAction('导入数据')"
        >
          <el-icon><Upload /></el-icon> 导入数据
        </el-button>
        <el-button
          v-if="hasExportPerm()"
          round
          plain
          @click="handleAction('导出数据')"
        >
          <el-icon><Download /></el-icon> 导出数据
        </el-button>
      </div>
    </section>

    <!-- ========== 第二组：使用 v-auth 指令绑定单个权限 ========== -->
    <section class="btn-group-section">
      <h3 class="section-title">使用 v-auth 指令绑定单个权限</h3>
      <div class="btn-row">
        <el-button
          v-auth="'add'"
          type="success"
          round
        >
          <el-icon><Plus /></el-icon> 新增
        </el-button>
        <el-button
          v-auth="'edit'"
          type="warning"
          round
        >
          <el-icon><EditPen /></el-icon> 编辑
        </el-button>
        <el-button
          v-auth="'delete'"
          type="danger"
          round
          plain
        >
          <el-icon><Delete /></el-icon> 删除
        </el-button>
        <el-button
          v-auth="'import'"
          round
          plain
        >
          <el-icon><Upload /></el-icon> 导入数据
        </el-button>
        <el-button
          v-auth="'export'"
          round
          plain
        >
          <el-icon><Download /></el-icon> 导出数据
        </el-button>
      </div>
    </section>

    <!-- ========== 第三组：使用 v-auth 指令绑定多个权限 ========== -->
    <section class="btn-group-section">
      <h3 class="section-title">使用 v-auth 指令绑定多个权限</h3>
      <div class="btn-row">
        <el-button
          v-auth="['add', 'edit']"
          type="success"
          round
        >
          <el-icon><Plus /></el-icon> 新增
        </el-button>
        <el-button
          v-auth="['add', 'edit']"
          type="warning"
          round
        >
          <el-icon><EditPen /></el-icon> 编辑
        </el-button>
        <el-button
          v-auth="['delete', 'admin']"
          type="danger"
          round
          plain
        >
          <el-icon><Delete /></el-icon> 删除
        </el-button>
        <el-button
          v-auth="['import', 'export']"
          round
          plain
        >
          <el-icon><Upload /></el-icon> 导入数据
        </el-button>
        <el-button
          v-auth="['import', 'export']"
          round
          plain
        >
          <el-icon><Download /></el-icon> 导出数据
        </el-button>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
// 单独的 script 块用于导入图标组件（非 setup 范围）
import { Plus, EditPen, Delete, Upload, Download } from '@element-plus/icons-vue'
export default {
  components: { Plus, EditPen, Delete, Upload, Download }
}
</script>

<style scoped>
.button-permission-page {
  max-width: 900px;
}

/* 页面标题 */
.page-title {
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
}

/* 权限输入框区域 */
.perm-input-area {
  margin-bottom: 28px;
}
.perm-input-area :deep(.el-textarea__inner) {
  background-color: #f6ffed !important;
  border-color: #b7eb8f !important;
  color: #52c41a !important;
  font-family: 'Courier New', Consolas, monospace;
  font-size: 14px;
  padding: 10px 15px;
  line-height: 1.6;
}

/* 每个按钮分组 */
.btn-group-section {
  background: #fff;
  border-radius: 8px;
  padding: 20px 28px;
  margin-bottom: 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

/* 按钮行 */
.btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

/* 按钮样式微调 */
.btn-row .el-button {
  font-size: 14px;
  padding: 8px 18px;
}
</style>
