<script lang="ts" setup>
import { ElMessageBox } from 'element-plus'

import avatarImg from '@/assets/imgs/avatar.gif'
import { useDesign } from '@/hooks/web/useDesign'
import { useUserStore } from '@/store/modules/user'
import LockDialog from './components/LockDialog.vue'
import LockPage from './components/LockPage.vue'
import { useLockStore } from '@/store/modules/lock'

defineOptions({ name: 'UserInfo' })

const { t } = useI18n()

const { push, replace } = useRouter()

const userStore = useUserStore()

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('user-info')

const avatar = computed(() => userStore.user.avatar || avatarImg)
const userName = computed(() => userStore.user.nickname ?? 'Admin')
const departmentName = computed(() => userStore.user.username || 'YL测试')

const lockStore = useLockStore()
const getIsLock = computed(() => lockStore.getLockInfo?.isLock ?? false)
const dialogVisible = ref<boolean>(false)
const lockScreen = () => {
  dialogVisible.value = true
}

const loginOut = async () => {
  try {
    await ElMessageBox.confirm(t('common.loginOutMessage'), t('common.reminder'), {
      confirmButtonText: t('common.ok'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    })
  } catch {
    return
  }
  await userStore.loginOut().catch(() => {})
  replace('/login?redirect=/bpm/task/create')
}
const toProfile = async () => {
  push('/user/profile')
}
const toDocument = () => {
  window.open('https://doc.iocoder.cn/')
}
</script>

<template>
  <div :class="prefixCls" class="flex items-center gap-16px pl-8px">
    <ElDropdown trigger="click">
      <div class="flex items-center gap-12px py-4px px-10px rounded-xl cursor-pointer">
        <div class="text-right">
          <div class="text-12px font-bold text-[#1E293B] flex items-center justify-end gap-4px">
            <span>{{ userName }}</span>
            <Icon icon="ep:circle-check-filled" :size="14" color="#3b82f6" />
          </div>
          <div class="text-10px text-slate-400 font-medium tracking-wide mt-2px">
            {{ departmentName }}
          </div>
        </div>
        <div class="relative shrink-0">
          <ElAvatar :src="avatar" alt="" class="!w-32px !h-32px rounded-[50%] border border-slate-200" />
          <span
            class="absolute bottom-0 right-0 w-10px h-10px bg-emerald-500 border-2 border-[#D5EBFE] rounded-full"
          ></span>
        </div>
      </div>
      <template #dropdown>
        <ElDropdownMenu>
          <ElDropdownItem @click="toProfile">
            <Icon icon="ep:tools" />
            <div>{{ t('common.profile') }}</div>
          </ElDropdownItem>
          <ElDropdownItem @click="toDocument">
            <Icon icon="ep:menu" />
            <div>{{ t('common.document') }}</div>
          </ElDropdownItem>
          <ElDropdownItem divided @click="lockScreen">
            <Icon icon="ep:lock" />
            <div>{{ t('lock.lockScreen') }}</div>
          </ElDropdownItem>
        </ElDropdownMenu>
      </template>
    </ElDropdown>

    <button
      type="button"
      class="flex items-center gap-6px text-12px font-semibold text-slate-600 bg-white px-12px py-6px rounded-8px border border-slate-200 shadow-sm cursor-pointer"
      @click="loginOut"
    >
      <Icon icon="ep:switch-button" :size="14" color="#94a3b8" />
      <span>退出</span>
    </button>
  </div>

  <LockDialog v-if="dialogVisible" v-model="dialogVisible" />

  <teleport to="body">
    <transition name="fade-bottom" mode="out-in">
      <LockPage v-if="getIsLock" />
    </transition>
  </teleport>
</template>

<style scoped lang="scss">
.fade-bottom-enter-active,
.fade-bottom-leave-active {
  transition:
    opacity 0.25s,
    transform 0.3s;
}

.fade-bottom-enter-from {
  opacity: 0;
  transform: translateY(-10%);
}

.fade-bottom-leave-to {
  opacity: 0;
  transform: translateY(10%);
}
</style>
