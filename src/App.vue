<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from './components/exercise/UnitToggler.vue'
import ThemeToggler from './components/exercise/ThemeToggler.vue'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="app-layout" :class="configStore.theme">
    <ThemeToggler />
    <nav class="navigation-bar">
      <RouterLink to="/">날씨 대시보드</RouterLink>
      <RouterLink to="/weatherAbout">서비스 소개</RouterLink>
      <UnitToggler />
    </nav>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  width: 100%;
  min-height: 100vh;
  padding: 20px;
  color: var(--color-text);
  background-color: var(--color-background);
  transition:
    color 0.3s,
    background-color 0.3s;
}

.app-layout.light {
  --color-background: #ffffff;
  --color-background-soft: #f8f8f8;
  --color-background-mute: #f2f2f2;
  --color-border: rgba(60, 60, 60, 0.12);
  --color-border-hover: rgba(60, 60, 60, 0.29);
  --color-heading: #2c3e50;
  --color-text: #2c3e50;
}

.app-layout.dark {
  --color-background: #181818;
  --color-background-soft: #222222;
  --color-background-mute: #282828;
  --color-border: rgba(84, 84, 84, 0.48);
  --color-border-hover: rgba(84, 84, 84, 0.65);
  --color-heading: #ffffff;
  --color-text: rgba(235, 235, 235, 0.8);
}

.navigation-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 28px;
  padding: 14px 20px;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 10px;
}

.navigation-bar a {
  padding: 4px 24px;
  color: var(--color-heading);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
}

.navigation-bar a + a {
  border-left: 1px solid var(--color-border-hover);
}

.navigation-bar a:hover,
.navigation-bar a.router-link-active {
  color: hsla(160, 100%, 37%, 1);
}

.main-content {
  width: 100%;
}

/* Vue 기본 스타일의 2열 그리드가 대시보드를 좁히지 않도록 조정합니다. */
:global(#app) {
  display: block;
  width: 100%;
}
</style>
