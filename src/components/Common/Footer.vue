<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="logo-area">
          <img src="/sy-11.png" alt="上海超导" class="logo">
        </div>
        <div class="contact-info">
          <p class="address">
            <i class="el-icon-location"></i>
            地址：上海市浦东新区康威路781号
          </p>
          <p class="phone">
            <i class="el-icon-phone"></i>
            电话：(总机) 021-50817399 (市场营销部) 021-64056173
          </p>
          <div class="email-section">
            <p class="email-title">
              <i class="el-icon-message"></i>
              邮箱：
            </p>
            <div class="email-list">
              <p>(销售) sales@shsctec.com</p>
              <p>(招聘) hr@shsctec.com</p>
              <p>(咨询) inquiry@shsctec.com</p>
              <p>(反商业贿赂) inspection@shsctec.com</p>
            </div>
          </div>
        </div>
      </div>
      <div class="copyright">
        <p>Copyright © All Rights Reserved 2017 沪ICP备20002803号-1 沪公网安备 31011502002867号 技术支持：上海网建设</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.footer {
  background: #2c3e50;
  color: #fff;
  padding: 20px 0;
  width: 100%;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
}

.footer-content {
  display: flex;
  align-items: center;
  gap: 30px;
}

.logo-area {
  .logo {
    width: 120px;
    height: auto;
  }
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 8px;

  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .email-section {
    display: flex;
    align-items: flex-start;
    gap: 8px;

    .email-title {
      white-space: nowrap;
    }

    .email-list {
      p {
        margin-bottom: 4px;
      }
    }
  }
}

.copyright {
  margin-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 10px;
  
  p {
    color: rgba(255, 255, 255, 0.6);
    font-size: 12px;
    margin: 0;
  }
}

@media screen and (max-width: 992px) {
  .footer-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
}

@media screen and (max-width: 768px) {
  .footer-container {
    padding: 0 20px;
  }

  .email-section {
    flex-direction: column;
  }
}
</style> 