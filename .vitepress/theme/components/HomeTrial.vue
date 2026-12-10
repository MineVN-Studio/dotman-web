<script setup lang="ts">
const DISCORD = 'https://minevn.net/studio'
const STEPS = ['Tham gia Discord MineVN Studio', 'Mở ticket đăng ký dùng thử', 'Dùng thử 14 ngày']
</script>

<template>
  <section id="dung-thu" class="home-section home-offer home-trial" aria-labelledby="home-trial-title">
    <p class="trial-prompt">Hoặc bạn muốn trải nghiệm thử trước?</p>
    <div class="panel">
      <div class="days" aria-hidden="true">
        <span class="free">Miễn phí</span>
        <span class="num">14</span>
        <span class="unit">ngày dùng thử</span>
      </div>

      <div class="body">
        <span class="eyebrow">Chương trình dùng thử</span>
        <h2 id="home-trial-title">Dùng thử <span class="hl">DotMan Premium</span> miễn phí 14 ngày</h2>
        <p>
          Dành cho chủ server chưa từng sử dụng DotMan. Trải nghiệm bản Premium với chuyển khoản QR tự duyệt,
          bảo mật cấu hình, mốc nạp và top nạp theo ngày, tuần, tháng... rồi quyết định có nên dùng lâu dài hay không.
        </p>

        <ol class="steps">
          <li v-for="(s, i) in STEPS" :key="s">
            <span class="no">{{ i + 1 }}</span>
            {{ s }}
          </li>
        </ol>

        <div class="actions">
          <a class="btn brand" :href="DISCORD" target="_blank" rel="noopener">Đăng ký dùng thử</a>
          <a class="btn alt" href="/docs/huong-dan/tinh-nang#so-sanh-ban-mien-phi-va-premium">Xem tính năng Premium</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.VPHome .home-section.home-trial {
  padding-top: 32px;
}

.home-trial > .trial-prompt {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 0 auto 24px;
  font-size: 15px;
  font-weight: 600;
  text-align: center;
}

.trial-prompt::before,
.trial-prompt::after {
  content: '';
  flex: 0 1 64px;
  height: 1px;
  background-color: var(--vp-c-divider);
}

.days {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.free {
  padding: 2px 12px;
  border-radius: 999px;
  background-color: var(--vp-badge-tip-bg);
  color: var(--vp-badge-tip-text);
  font-size: 13px;
  font-weight: 600;
}

.num {
  font-size: 96px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -3px;
  color: var(--vp-c-brand-1);
}

.unit {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.steps {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

.steps li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 5px 14px 5px 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background-color: var(--vp-c-bg);
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.no {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
}
</style>
