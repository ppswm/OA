<template>
  <div class="mobile-banner">
    <div class="banner-item" :style="{ backgroundImage: `url(${bannerItem.image})` }">
      <div class="banner-content">
        <h1 class="title">
          {{ bannerItem.title }}
        </h1>
        <h1 class="description">
          {{ bannerItem.description }}
        </h1>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// 定义props，允许从外部传入bannerData
const props = defineProps({
  bannerData: {
    type: Object,
    default: () => null
  }
})

// 使用第一张banner图
const bannerItem = computed(() => {
  if (props.bannerData) {
    return props.bannerData
  }
  
  // 默认使用第一张图
  return {
    image: '/images/homebanner/Banner01.jpg',
    title: '生产一种产品    推动一种进步',
    description: '释放一种能量    改变一次世界'
  }
})
</script>

<style scoped lang="scss">
.mobile-banner {
  position: relative;
  width: 100%;
  height: 60vh;
  min-height: 400px;
  overflow: hidden;
}

.banner-item {
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0) 60%);
  }
}

.banner-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: white;
  width: 90%;
  max-width: 500px;
  padding: 0 20px;
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
  font-family: 'AlibabaPuHuiTi', sans-serif;
  text-shadow: 2px 2px 4px rgba(56, 84, 108, 0.6);
  line-height: 1.4;
}

.description {
  font-size: 24px;
  font-weight: bold;
  line-height: 1.4;
  font-family: 'AlibabaPuHuiTi', sans-serif;
  text-shadow: 2px 2px 4px rgba(56, 84, 108, 0.6);
}

@media screen and (max-width: 480px) {
  .mobile-banner {
    height: 50vh;
    min-height: 350px;
  }

  .title {
    font-size: 20px;
    margin-bottom: 12px;
  }

  .description {
    font-size: 20px;
  }
}

@media screen and (max-width: 360px) {
  .title {
    font-size: 18px;
    margin-bottom: 10px;
  }

  .description {
    font-size: 18px;
  }
}
</style> 