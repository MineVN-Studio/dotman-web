<script setup lang="ts">
import { withBase } from 'vitepress'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <aside class="kinghost-banner" aria-label="Thông báo hợp tác">
    <a class="banner-link" href="#license-kinghost">
      <img :src="withBase('/kinghost.png')" alt="" width="32" height="32" />
      <span class="message">
        <strong>DotMan x KingHost</strong>
        <span>License Premium độc quyền giá rẻ dành riêng cho khách hàng KingHost</span>
      </span>
      <span class="action">
        <span class="action-label">Xem ngay</span>
        <ArrowRight :size="16" aria-hidden="true" />
      </span>
    </a>
  </aside>
</template>

<style scoped>
.kinghost-banner {
  position: relative;
  z-index: 1;
  background-color: var(--kinghost-gold);
}

.banner-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  max-width: 1152px;
  margin: 0 auto;
  padding: 10px 24px;
  color: #161a17;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.banner-link img,
.action {
  flex-shrink: 0;
}

.message {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 12px;
}

.message strong {
  font-weight: 700;
}

.action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  background-color: #12382a;
  color: #fff;
  font-weight: 700;
}

.action-label {
  display: none;
}

.banner-link:hover .action,
.banner-link:focus-visible .action {
  background-color: #1d4c39;
  text-decoration: underline;
}

.banner-link:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -3px;
}

@media (min-width: 640px) {
  .action-label {
    display: inline;
  }
}
</style>
