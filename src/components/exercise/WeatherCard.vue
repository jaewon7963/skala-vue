<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()

const props = defineProps({
  cityItem: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['city_clicked', 'showDetail', 'showRunningDetail'])

const displayTemp = computed(() => {
  const rawTemp = props.cityItem.temp

  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }

  return rawTemp
})
</script>

<template>
  <div class="weather-card" @click="emit('city_clicked', cityItem)">
    <p>{{ cityItem.name }} ({{ cityItem.status }})</p>
    <p>현재 기온 : {{ displayTemp }}{{ configStore.unitSymbol }}</p>
    <el-button class="describe-btn" plain @click.stop="emit('showDetail', cityItem)">
      상세보기
    </el-button>

    <label v-if="cityItem.temp >= 25" style="background-color: red">더움 ! (25도 이상)</label>

    <label v-else style="background-color: skyblue"> 선선함 (25도 미만) </label>

    <el-button class="running-btn" type="success" @click.stop="emit('showRunningDetail', cityItem)">
      달리기 점수
    </el-button>
  </div>
</template>

<style scoped>
.weather-card {
  position: relative;

  width: 100%;
  min-height: 145px;

  margin-bottom: 15px;
  padding: 20px;

  color: var(--color-text);
  background-color: var(--color-background);

  border: 1px solid var(--color-border);
  border-radius: 8px;

  box-sizing: border-box;

  cursor: pointer;
}

.weather-card label {
  display: inline-block;

  margin-top: 3px;
  padding: 5px 10px;

  color: white;
  border-radius: 5px;

  font-size: 15px;
}

.describe-btn {
  position: absolute;
  top: 22px;
  right: 18px;
}

.running-btn {
  margin-top: 10px;
  font-weight: 600;
}
</style>
