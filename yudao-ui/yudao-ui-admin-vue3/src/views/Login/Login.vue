<template>
  <main :class="[prefixCls, { 'is-dark': appStore.getIsDark }]">
    <div class="glass-stage" aria-hidden="true">
      <span class="glass-tile glass-tile--1"></span>
      <span class="glass-tile glass-tile--2"></span>
      <span class="glass-tile glass-tile--3"></span>
      <span class="glass-tile glass-tile--4"></span>
      <span class="glass-tile glass-tile--5"></span>
      <span class="glass-tile glass-tile--6"></span>
      <span class="glass-glow glass-glow--left"></span>
      <span class="glass-glow glass-glow--right"></span>
    </div>

    <section class="login-visual">
      <div class="brand-lockup">
        <svg
          width="42"
          height="34"
          viewBox="0 0 32 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="loginKnMain" x1="0" y1="0" x2="32" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1e6fff" />
              <stop offset="100%" stop-color="#1049c3" />
            </linearGradient>
            <linearGradient id="loginKnAccent" x1="0" y1="26" x2="32" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#00b4ff" />
              <stop offset="100%" stop-color="#006cff" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="5.5" height="24" rx="1.5" fill="url(#loginKnMain)" />
          <path d="M6.5 13 L15 4 H21 L11.5 14.5 L22.5 25 H16.5 L6.5 13 Z" fill="url(#loginKnMain)" />
          <path d="M18.5 4 L28 25 H22.5 L14.5 7.5" fill="url(#loginKnAccent)" />
          <rect x="25.5" y="4" width="5.5" height="21" rx="1.5" fill="url(#loginKnMain)" />
        </svg>
        <span class="brand-divider"></span>
        <span class="brand-copy">
          <b>康奈网络</b>
          <small>Konne.cn</small>
        </span>
        <span class="brand-badge">MT</span>
      </div>
      <h1>康奈网络MT管理系统</h1>
    </section>

    <section class="form-stage">
      <div class="form-card">
        <LoginForm class="w-full" />
        <MobileForm class="w-full" />
        <QrCodeForm class="w-full" />
        <RegisterForm class="w-full" />
        <SSOLoginVue class="w-full" />
        <ForgetPasswordForm class="w-full" />
      </div>
    </section>
  </main>
</template>
<script lang="ts" setup>
import { useDesign } from '@/hooks/web/useDesign'
import { useAppStore } from '@/store/modules/app'

import {
  LoginForm,
  MobileForm,
  QrCodeForm,
  RegisterForm,
  SSOLoginVue,
  ForgetPasswordForm
} from './components'
import { LoginStateEnum, useLoginState } from './components/useLogin'

defineOptions({ name: 'Login' })

useLoginState().setLoginState(LoginStateEnum.LOGIN)

const appStore = useAppStore()
const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('login')
</script>

<style lang="scss" scoped>
$prefix-cls: #{$namespace}-login;

.#{$prefix-cls} {
  position: relative;
  display: grid;
  width: 100%;
  min-height: 100vh;
  overflow: hidden auto;
  color: #1d2433;
  background: linear-gradient(135deg, #eaf4ff 0%, #d7ebfb 42%, #eef6ff 100%);
  isolation: isolate;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 24px;
  padding: 48px 6vw;
}

.glass-stage {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.glass-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);

  &--left {
    top: 8%;
    left: -8%;
    width: 46vw;
    height: 46vw;
    background: rgb(120 190 255 / 35%);
  }

  &--right {
    right: -6%;
    bottom: -10%;
    width: 38vw;
    height: 38vw;
    background: rgb(186 224 255 / 55%);
  }
}

.glass-tile {
  position: absolute;
  background:
    linear-gradient(145deg, rgb(255 255 255 / 62%), rgb(170 214 255 / 28%) 48%, rgb(90 168 235 / 22%));
  border: 1px solid rgb(255 255 255 / 70%);
  box-shadow:
    0 28px 60px rgb(80 140 200 / 16%),
    inset 0 1px 0 rgb(255 255 255 / 80%);
  backdrop-filter: blur(10px);
  transform-origin: center;
}

.glass-tile--1 {
  top: 8%;
  left: -6%;
  width: 42vw;
  height: 34vh;
  border-radius: 8px;
  transform: rotate(-18deg) skewX(-8deg);
}

.glass-tile--2 {
  top: 28%;
  left: 8%;
  width: 36vw;
  height: 38vh;
  border-radius: 6px;
  transform: rotate(-14deg) skewX(-10deg);
}

.glass-tile--3 {
  top: 52%;
  left: -2%;
  width: 48vw;
  height: 42vh;
  background: linear-gradient(150deg, rgb(70 150 230 / 38%), rgb(210 232 255 / 40%));
  transform: rotate(-16deg) skewX(-6deg);
}

.glass-tile--4 {
  top: 4%;
  right: 18%;
  width: 28vw;
  height: 30vh;
  transform: rotate(-12deg);
}

.glass-tile--5 {
  right: -8%;
  bottom: 6%;
  width: 40vw;
  height: 46vh;
  transform: rotate(-20deg) skewX(-8deg);
}

.glass-tile--6 {
  top: 38%;
  right: 32%;
  width: 22vw;
  height: 26vh;
  opacity: 0.7;
  transform: rotate(-8deg);
}

.login-visual {
  position: relative;
  z-index: 1;
  justify-self: center;
  max-width: 520px;
  padding-right: 12px;
}

.brand-lockup {
  display: flex;
  margin-bottom: 22px;
  gap: 10px;
  align-items: center;
}

.brand-divider {
  width: 1px;
  height: 22px;
  background: #9db8d9;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  color: #0052d9;
  line-height: 1.05;

  b {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  small {
    margin-top: 3px;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }
}

.brand-badge {
  display: flex;
  height: 16px;
  padding: 0 6px;
  margin-left: 2px;
  font-size: 10px;
  font-style: italic;
  font-weight: 800;
  color: #fff;
  background: #0066ff;
  border-radius: 2px;
  letter-spacing: 0.08em;
  align-items: center;
}

.login-visual h1 {
  margin: 0;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 700;
  line-height: 1.25;
  color: #1a1f2c;
  letter-spacing: 0.02em;
}

.form-stage {
  position: relative;
  z-index: 1;
  display: flex;
  min-width: 0;
  justify-content: center;
}

.form-card {
  width: min(100%, 400px);
  padding: 36px 32px 28px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 24px 60px rgb(80 130 180 / 18%);

  :deep(.login-form) {
    .el-form-item {
      margin-bottom: 18px;
    }

    h2 {
      margin-bottom: 8px;
      font-size: 22px;
      font-weight: 700;
      color: #1a1f2c;
    }
  }
}

@media (width <= 768px) {
  .#{$prefix-cls} {
    display: flex;
    padding: 48px 20px 32px;
    flex-direction: column;
    justify-content: center;
    gap: 28px;
  }

  .login-visual {
    max-width: none;
    padding: 0;
    text-align: center;
    justify-self: center;
  }

  .brand-lockup {
    justify-content: center;
  }

  .form-stage {
    justify-content: center;
  }

  .form-card {
    width: min(100%, 400px);
  }
}

@media (width <= 520px) {
  .#{$prefix-cls} {
    padding: 28px 14px max(20px, env(safe-area-inset-bottom));
  }

  .form-card {
    padding: 28px 18px 20px;
  }

  .login-visual h1 {
    font-size: 24px;
  }
}
</style>
