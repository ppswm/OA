<script setup lang="ts">
import Header from '@/components/Common/Header.vue'
import MobileHeader from '@/components/Common/MobileHeader.vue'
import { watch, onMounted } from 'vue';
import i18n from './i18n';
import { useLangStore } from '@/pinia/stores/lang';

// 获取语言存储实例
const langStore = useLangStore();

// 处理URL中的语言参数
const handleUrlLangParam = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get('lang');

  if (langParam && (langParam === 'zh' || langParam === 'en')) {
    // 设置语言状态
    langStore.setLang(langParam === 'zh' ? 'zh-CN' : 'en-US');
    // 设置i18n语言
    i18n.global.locale.value = langParam;
    // 清理URL参数，保持页面整洁
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.delete('lang');
    window.history.replaceState({}, '', newUrl.toString());
  }
};

// 监听语言变化并更新<html>标签的lang属性
watch(
  () => i18n.global.locale.value,
  (newLang: string) => {
    console.log(newLang);
    document.documentElement.lang = newLang;
  },
  { immediate: true } // 立即执行一次以设置初始语言
);

// 组件挂载时处理URL参数
onMounted(() => {
  handleUrlLangParam();
});
</script>

<template>
  <div class="app">
    <!-- 桌面端Header -->
    <Header class="desktop-only" />
    <!-- 移动端Header -->
    <MobileHeader class="mobile-only" />
    <router-view></router-view>
  </div>
</template>

<style lang="scss">
.app {
  min-height: 100vh;
  background: url('/images/背景1.jpg') no-repeat center center fixed;
  background-size: cover;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 0%, rgba(189, 215, 238, 0.6) 100%);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    z-index: 0;
    backdrop-filter: blur(12px) saturate(180%);
  }

  > * {
    position: relative;
    z-index: 2;
  }
  
} 

// 显示控制类
.desktop-only {
  display: block;
}

.mobile-only {
  display: none;
}

/* 移动端适配 */
@media screen and (max-width: 768px) {
  .desktop-only {
    display: none !important;
  }

  .mobile-only {
    display: block !important;
  }
}

// 重置默认样式
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  line-height: 1.5;
}

a {
  text-decoration: none;
  color: inherit;
}

img {
  max-width: 100%;
  height: auto;
}
</style>
