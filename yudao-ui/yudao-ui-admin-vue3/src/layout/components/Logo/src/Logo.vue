<script lang="ts" setup>
import { computed, unref } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'
import { getLayoutRenderMode } from '@/utils/layout'

defineOptions({ name: 'Logo' })

const props = withDefaults(
  defineProps<{
    compact?: boolean
  }>(),
  { compact: false }
)

const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('logo')
const appStore = useAppStore()
const layout = computed(() => appStore.getLayout)
const collapse = computed(() => appStore.getCollapse)

const show = computed(
  () => !props.compact && (getLayoutRenderMode(unref(layout)) !== 'classic' || !unref(collapse))
)
</script>

<template>
  <div>
    <router-link
      aria-label="康奈网络"
      :class="[
        prefixCls,
        getLayoutRenderMode(layout) !== 'classic' ? `${prefixCls}--header` : '',
        'flex !h-[var(--logo-height)] min-w-0 items-center cursor-pointer relative decoration-none overflow-hidden'
      ]"
      to="/"
    >
      <div class="flex items-center gap-8px select-none py-1">
        <svg
          width="32"
          height="26"
          viewBox="0 0 32 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="shrink-0"
        >
          <defs>
            <linearGradient id="knMainGrad" x1="0" y1="0" x2="32" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1e6fff" />
              <stop offset="100%" stop-color="#1049c3" />
            </linearGradient>
            <linearGradient id="knAccentGrad" x1="0" y1="26" x2="32" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#00b4ff" />
              <stop offset="100%" stop-color="#006cff" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="5.5" height="24" rx="1.5" fill="url(#knMainGrad)" />
          <path d="M6.5 13 L15 4 H21 L11.5 14.5 L22.5 25 H16.5 L6.5 13 Z" fill="url(#knMainGrad)" />
          <path d="M18.5 4 L28 25 H22.5 L14.5 7.5" fill="url(#knAccentGrad)" />
          <rect x="25.5" y="4" width="5.5" height="21" rx="1.5" fill="url(#knMainGrad)" />
        </svg>
        <div v-if="show" class="w-1px h-20px bg-slate-300"></div>
        <div v-if="show" class="flex flex-col justify-center">
          <span class="text-14px font-bold tracking-wider text-[#0052D9] leading-none">康奈网络</span>
          <span class="text-11px font-black tracking-wide text-[#0052D9]/90 leading-none mt-3px">
            Konne.cn
          </span>
        </div>
        <div
          v-if="show"
          class="bg-[#0066FF] text-white text-10px font-extrabold italic tracking-wider px-6px py-3px rounded-sm shadow-sm ml-4px h-20px flex items-center"
        >
          MT
        </div>
      </div>
    </router-link>
  </div>
</template>
