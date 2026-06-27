<template>
  <div class="max-w-screen-2xl mx-auto">
    <!-- Hero 背景图片区域 -->
    <div class="relative mb-8 overflow-hidden rounded-2xl">
      <!-- 背景图片 -->
      <div class="absolute inset-0 hero-wallpaper"></div>

      <!-- 内容 -->
      <div class="relative px-8 py-12 md:py-16">
        <h1 class="inline px-4 py-2 rounded-lg bg-white/90 dark:bg-[#1a1a2e]/90 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          {{ config.nav.about }} - {{ config.title }}
        </h1>
      </div>
    </div>

    <!-- 关于内容 -->
    <div class="bg-white/60 dark:bg-[#1e293b]/60 backdrop-blur-[2px] rounded-2xl border border-gray-200 dark:border-gray-800 p-8">
      <div class="max-w-2xl mx-auto space-y-6 text-gray-700 dark:text-gray-300">
        <p class="text-lg leading-relaxed">
          精选高质量网站导航，开发工具、AI 服务、云平台一站直达
        </p>

        <div class="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">关于本站</h2>
          <p>星同导航（StarNav）是一个精选技术导航站，收录了 400+ 个高质量网站，覆盖前端、后端、AI、云平台、开发工具等 15+ 个分类。所有站点均经过人工筛选和审核，确保质量和可用性。</p>
        </div>

        <div class="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">特色功能</h2>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-blue-500 mt-1">●</span>
              <span>精选分类导航 — 400+ 站点，15+ 分类，覆盖主流技术栈</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-blue-500 mt-1">●</span>
              <span>快捷搜索 — 支持按名称/描述/标签搜索，一键直达</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-blue-500 mt-1">●</span>
              <span>深色模式 — 护眼暗色主题，自动跟随系统</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-blue-500 mt-1">●</span>
              <span>热门/新品标记 — 🔥 热门推荐、✨ 新收录站点一目了然</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-blue-500 mt-1">●</span>
              <span>PWA 支持 — 可安装到桌面，离线缓存，访问更流畅</span>
            </li>
          </ul>
        </div>

        <div class="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">友链交换</h2>
          <p>欢迎联系交换友链，要求：技术相关站点、内容优质、持续维护。</p>
          <p>联系方式见下方。</p>
        </div>

        <div class="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">联系方式</h2>
          <p>如有建议、反馈或友链需求，欢迎通过以下方式联系：</p>
          <ul class="space-y-2">
            <li class="flex items-center gap-2">
              <Icon icon="mdi:email" class="w-5 h-5 text-gray-400" />
              <span>邮箱：wangkai233@qq.com</span>
            </li>
            <li class="flex items-center gap-2">
              <Icon icon="mdi:github" class="w-5 h-5 text-gray-400" />
              <span>GitHub：<a href="https://github.com/wangkai000" target="_blank" class="text-blue-500 hover:underline">wangkai000</a></span>
            </li>
          </ul>
        </div>

        <div class="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">开源</h2>
          <p>本项目完全开源，欢迎 Star 和贡献代码。</p>
          <div class="flex flex-wrap gap-4">
            <a
              href="https://github.com/wangkai000/nuxt-one-nav"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Icon icon="mdi:github" class="w-5 h-5" />
              <span>GitHub</span>
              <Icon icon="mdi:open-in-new" class="w-3.5 h-3.5 text-gray-400" />
            </a>
            <a
              href="https://gitee.com/wangkai000/my-nuxt-nav"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Icon icon="simple-icons:gitee" class="w-5 h-5 text-red-500 dark:text-red-400" />
              <span>Gitee</span>
              <Icon icon="mdi:open-in-new" class="w-3.5 h-3.5 text-gray-400" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
const config = useRuntimeConfig().public.siteConfig

useHead({
  title: `${config.nav.about} - ${config.title}`,
  meta: [{ name: 'description', content: `${config.nav.about} ${config.title} - ${config.description}` }]
})
</script>
