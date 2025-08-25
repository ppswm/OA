const fs = require('fs');
const path = require('path');

const template = `<template>
  <div class="page-container">
    <h1>{{ t('pages.ROUTE_NAME.title') }}</h1>
    <div class="content">
      <!-- Content will be added here -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<style scoped lang="scss">
.page-container {
  padding: 100px 40px 40px;
  max-width: 1400px;
  margin: 0 auto;

  .content {
    margin-top: 20px;
  }
}

@media screen and (max-width: 768px) {
  .page-container {
    padding: 80px 20px 20px;
  }
}
</style>`;

const pages = [
  'Home',
  'Company/Vision',
  'Company/events',
  'Company/Partners',
  'Company/Honors',
  'Company/Structure/Center',
  'Company/Structure/Lab',
  'Company/Structure/Tech',
  'Company/Structure/Materials',
  'Applications/Magnetic',
  'Applications/Nuclear',
  'Applications/Power',
  'Products/Tape',
  'Products/Performance',
  'Products/Advantages/Tech',
  'Products/Advantages/Equipment',
  'Products/Advantages/Quality',
  'Products/Advantages/Support',
  'Products/Service',
  'News/Company',
  'News/Downloads',
  'Contact/recruit',
  'Contact/Postdoc',
  'Contact/Info'
];

const viewsDir = path.join(__dirname, '../src/views');

pages.forEach(page => {
  const pagePath = path.join(viewsDir, page, 'index.vue');
  const routeName = page.toLowerCase().replace(/\//g, '.');
  
  // Create directory if it doesn't exist
  fs.mkdirSync(path.dirname(pagePath), { recursive: true });
  
  // Create file with template
  fs.writeFileSync(pagePath, template.replace('ROUTE_NAME', routeName));
  
  console.log(`Created ${pagePath}`);
});

console.log('All pages generated successfully!'); 