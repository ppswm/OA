<template>
  <div class="page-container">
    <h1 class="page-title">{{ t("pages.products.advantages.technology.title") }}</h1>

    <!-- 应用案例部分 -->
    <div class="content-section">
      <div class="section-header">
        <h2 class="section-title">
          {{ t("pages.products.advantages.technology.introduction.cases[0].title") }}
        </h2>
      </div>
      <div
        class="text-block"
        v-html="renderContent(t('pages.products.advantages.technology.introduction.cases[0].content'))"
      ></div>
      <div style="text-align: center;">
        <img src="/images/products/超快脉冲激光沉积技术.png" />
      </div>
    </div>
    <div class="decorative-divider"></div>

    <div class="content-section">
      <div class="section-header">
        <h2 class="section-title">
          {{ t("pages.products.advantages.technology.introduction.cases[1].title") }}
        </h2>
      </div>
      <div
        class="text-block"
        v-html="renderContent(t('pages.products.advantages.technology.introduction.cases[1].content'))"
      ></div>
      <div style="text-align: center;">
        <img src="/images/products/超大离子源快速IBAD镀膜技术.png" />
      </div>
    </div>
    <div class="decorative-divider"></div>

    <div class="content-section">
      <div class="section-header">
        <h2 class="section-title">
          {{ t("pages.products.advantages.technology.introduction.cases[2].title") }}
        </h2>
      </div>
      <div
        class="text-block"
        v-html="renderContent(t('pages.products.advantages.technology.introduction.cases[2].content'))"
      ></div>
      <div style="text-align: center;">
        <img src="/images/products/精密定制的金属基带技术.png" />
      </div>
    </div>
    <div class="decorative-divider"></div>

    <div class="content-section">
      <div class="section-header">
        <h2 class="section-title">
          {{ t("pages.products.advantages.technology.introduction.cases[3].title") }}
        </h2>
      </div>
      <div
        class="text-block"
        v-html="renderContent(t('pages.products.advantages.technology.introduction.cases[3].content'))"
      ></div>
      <div style="text-align: center;">
        <img src="/images/products/非接触式低温瞬冷连续封装技术.png" />
      </div>
    </div>
    <div class="decorative-divider"></div>

    <div class="content-section">
      <div class="section-header">
        <h2 class="section-title">
          {{ t("pages.products.advantages.technology.introduction.cases[4].title") }}
        </h2>
      </div>
      <div
        class="text-block"
        v-html="renderContent(t('pages.products.advantages.technology.introduction.cases[4].content'))"
      ></div>
      <div style="text-align: center;">
        <img src="/images/products/低温强场高性能的磁通钉扎技术.png" />
      </div>
    </div>
    <div class="decorative-divider"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";


const { t } = useI18n();

// 渲染带有换行的内容
const renderContent = (content: string) => {
  if (!content) return "";
  return content
    .split("\n\n")
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");
};
</script>

<style scoped>
@import "@/assets/styles/content-blocks.scss";
.page-container {

  max-width: 1200px;
  margin: 0 auto;
}

@media screen and (max-width: 768px) {
  .page-container {
    padding: 30px 15px;
  }
}
.page-container {
  overflow: auto;
}
</style> 