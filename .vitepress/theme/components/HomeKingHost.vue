<script setup lang="ts">
import { withBase } from 'vitepress'

const DISCORD = 'https://minevn.net/studio'
</script>

<template>
  <section id="license-kinghost" class="home-section home-offer home-kinghost" aria-labelledby="home-kinghost-title">
    <div class="panel">
      <div class="partner-price">
        <img :src="withBase('/kinghost.png')" alt="" width="80" height="80" loading="lazy" />
        <span class="amount">199.000đ</span>
        <span class="savings">Tiết kiệm 150.000đ</span>
      </div>

      <div class="body">
        <span class="eyebrow">DotMan x KingHost</span>
        <h2 id="home-kinghost-title"><span class="hl">DotMan Premium</span> dành riêng cho khách hàng KingHost</h2>
        <p>
          Sở hữu đầy đủ DotMan Premium với giá thấp hơn license phổ thông, ưu đãi độc quyền chỉ dành riêng cho khách hàng
          đang vận hành server trên hạ tầng của KingHost.
        </p>

        <div class="actions">
          <a class="btn brand" :href="DISCORD" target="_blank" rel="noopener">Húp ngay</a>
          <a class="btn kinghost-link" href="https://kinghost.vn/" target="_blank" rel="noopener">
            <img :src="withBase('/kinghost.png')" alt="" width="22" height="22" loading="lazy" />
            Trang chủ KingHost
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-kinghost {
  --offer-accent: #854d0e;
  --offer-border: color-mix(in srgb, var(--kinghost-gold) 55%, var(--vp-c-divider));
}

.dark .home-kinghost {
  --offer-accent: #ffcf53;
}

.home-kinghost .panel {
  border-top: 3px solid var(--kinghost-gold);
  background-color: color-mix(in srgb, var(--kinghost-gold) 5%, var(--vp-c-bg-soft));
}

.partner-price {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
}

.amount {
  color: var(--offer-accent);
  font-size: 38px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -1px;
}

.savings {
  padding: 2px 12px;
  border-radius: 999px;
  background-color: var(--vp-badge-tip-bg);
  color: var(--offer-accent);
  font-size: 13px;
  font-weight: 600;
}

.btn.kinghost-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--kinghost-gold);
  color: #3f2400;
}

.kinghost-link img {
  flex-shrink: 0;
}

.btn.kinghost-link:hover {
  background-color: #ffd04a;
  color: #3f2400;
}
</style>
