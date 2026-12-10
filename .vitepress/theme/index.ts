import { defineAsyncComponent, defineComponent, h, nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useData, useRoute, useRouter, type Theme } from 'vitepress'
// bản không kèm font Inter: site dùng Be Vietnam Pro, tránh tải và preload thừa font mặc định
import DefaultTheme from 'vitepress/theme-without-fonts'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import FaqItem from './components/FaqItem.vue'
import HomeGateways from './components/HomeGateways.vue'
import HomeFaq from './components/HomeFaq.vue'
import HomeIntro from './components/HomeIntro.vue'
import HomeKingHost from './components/HomeKingHost.vue'
import HomeKingHostBanner from './components/HomeKingHostBanner.vue'
import HomeOutro from './components/HomeOutro.vue'
import HomePricing from './components/HomePricing.vue'
import HomeQuickStart from './components/HomeQuickStart.vue'
import HomeStats from './components/HomeStats.vue'
import HomeTools from './components/HomeTools.vue'
import HomeTrial from './components/HomeTrial.vue'
import PageActions from './components/PageActions.vue'
import ReleaseIndex from './components/ReleaseIndex.vue'
import ReleaseList from './components/ReleaseList.vue'
import SiteFooter from './components/SiteFooter.vue'
import ToolIndex from './components/ToolIndex.vue'
import { setupReveal } from './reveal'
import { setupSmoothScroll } from './smooth-scroll'
import './style.css'
import './home.css'
import './tools.css'

// Các công cụ (kèm yaml, datepicker, date-fns) chỉ tải khi mở trang công cụ, không làm nặng các trang khác
const tools = {
  PointCalculator: () => import('./components/PointCalculator.vue'),
  BankingBuilder: () => import('./tools/BankingBuilder.vue'),
  DiscordConverter: () => import('./tools/DiscordConverter.vue'),
  FrameBuilder: () => import('./tools/FrameBuilder.vue'),
  MilestoneBuilder: () => import('./tools/MilestoneBuilder.vue'),
  PlaceholderBuilder: () => import('./tools/PlaceholderBuilder.vue'),
  PromoTools: () => import('./tools/PromoTools.vue'),
}

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    setup() {
      const route = useRoute()
      const router = useRouter()
      const { frontmatter, page } = useData()
      // GitHub Pages trả 404 cho đường dẫn thừa dấu / ở cuối (ví dụ /docs/), chuyển sang bản không có dấu /
      const fixTrailingSlash = () => {
        const { pathname, search, hash } = location
        if (!page.value.isNotFound || pathname === '/' || !pathname.endsWith('/')) return
        const href = pathname.replace(/\/+$/, '') + search + hash
        history.replaceState(history.state, '', href)
        router.go(href)
      }
      let stop = () => {}
      // khối của trang chủ hiện dần khi cuộn tới, theo dõi lại sau mỗi lần chuyển trang
      const start = () => {
        stop()
        stop = route.path === '/' ? setupReveal() : () => {}
      }
      let stopSmooth = () => {}
      onMounted(() => {
        fixTrailingSlash()
        start()
        stopSmooth = setupSmoothScroll()
      })
      watch(
        () => route.path,
        () => {
          fixTrailingSlash()
          nextTick(start)
        },
      )
      onBeforeUnmount(() => {
        stop()
        stopSmooth()
      })
      return () =>
        h(DefaultTheme.Layout, null, {
          'home-hero-before': () => h(HomeKingHostBanner),
          'home-features-before': () => h(HomeIntro),
          'layout-bottom': () => (frontmatter.value.layout === 'home' ? h(SiteFooter) : null),
        })
    },
  }),
  enhanceApp({ app }) {
    app.component('FaqItem', FaqItem)
    app.component('HomeFaq', HomeFaq)
    app.component('HomeGateways', HomeGateways)
    app.component('HomeKingHost', HomeKingHost)
    app.component('HomeOutro', HomeOutro)
    app.component('HomePricing', HomePricing)
    app.component('HomeQuickStart', HomeQuickStart)
    app.component('HomeStats', HomeStats)
    app.component('HomeTools', HomeTools)
    app.component('HomeTrial', HomeTrial)
    app.component('PageActions', PageActions)
    app.component('ReleaseIndex', ReleaseIndex)
    app.component('ReleaseList', ReleaseList)
    app.component('ToolIndex', ToolIndex)
    for (const [name, loader] of Object.entries(tools)) app.component(name, defineAsyncComponent(loader))
  },
} satisfies Theme
