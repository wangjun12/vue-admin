<script setup lang="ts">
// 首页组件 - 使用 welcome.png 作为背景图
</script>

<template>
  <div class="home-page">
    <div class="welcome-content">
      <h1 class="welcome-title">欢迎回来 👋</h1>
      <p class="welcome-subtitle">Geeker Admin 管理系统</p>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  width: 100%;
  height: 100%;
  background-image: url('@/imgs/welcome.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
/* 半透明遮罩层，确保文字可读 */
.home-page::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(255, 255, 255, 0.65);
}
.welcome-content {
  position: relative;
  z-index: 1;
  text-align: center;
}
.welcome-title {
  font-size: 36px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
}
.welcome-subtitle {
  font-size: 18px;
  color: #666;
}
</style>
