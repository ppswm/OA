<template>
  <div class="home">
    <Banner />
    <Header />
    <main class="main-content">
      <!-- 这里后续会添加首页的其他内容 -->
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Common/Header.vue'
import Banner from '@/components/Home/Banner.vue'
</script>

<style scoped lang="scss">
.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  position: relative;
  z-index: 2;
  margin-top: 100vh;
  background: #fff;
  padding: 40px 0;
}

@media screen and (max-width: 768px) {
  .main-content {
    margin-top: 60px; /* 响应式调整，与header的移动端高度对应 */
  }
}
</style>