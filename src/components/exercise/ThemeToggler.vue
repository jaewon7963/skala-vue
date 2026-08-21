<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <button type="button" class="theme-toggler" @click="configStore.toggleTheme">
    {{ configStore.isDarkMode ? '☀️' : '🌙' }}
    {{ configStore.themeButtonLabel }}
  </button>
</template>

<style scoped>
.theme-toggler {
  padding: 8px 14px;
  color: white;
  background-color: #555f6d;
  border: 0;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.theme-toggler:hover {
  background-color: #3f4752;
}
</style>
