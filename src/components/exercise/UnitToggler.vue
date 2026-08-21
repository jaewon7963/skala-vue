<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span>
      현재 단위 :
      {{ configStore.unit === 'celsius' ? '섭씨' : '화씨' }}
      {{ configStore.unitSymbol }}
    </span>

    <button type="button" @click="configStore.toggleUnit">단위 변경</button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 12px;
}

.unit-toggler span {
  color: var(--color-text);
  font-size: 14px;
  white-space: nowrap;
}

.unit-toggler button {
  padding: 8px 14px;
  color: white;
  background-color: #39708f;
  border: 0;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.2s;
}

.unit-toggler button:hover {
  background-color: #285973;
  transform: translateY(-1px);
}
</style>
