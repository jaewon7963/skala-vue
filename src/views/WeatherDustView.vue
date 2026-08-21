<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const cityList = [
  { id: 'city_01', name: '서울', q: 'Seoul' },
  { id: 'city_02', name: '수원', q: 'Suwon' },
  { id: 'city_03', name: '부산', q: 'Busan' },
  { id: 'city_04', name: '청주', q: 'Cheongju' },
  { id: 'city_05', name: '광주', q: 'Gwangju' },
  { id: 'city_06', name: '울산', q: 'Ulsan' },
]

const cityData = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const aqiLabel = computed(() => {
  const labels = {
    1: '좋음',
    2: '양호',
    3: '보통',
    4: '나쁨',
    5: '매우 나쁨',
  }

  return labels[cityData.value?.aqi] ?? '-'
})

const aqiTagType = computed(() => {
  if (cityData.value?.aqi <= 2) {
    return 'success'
  }

  if (cityData.value?.aqi === 3) {
    return 'warning'
  }

  return 'danger'
})

const runningScoreDetails = computed(() => {
  if (!cityData.value) {
    return { air: 0, visibility: 0, precipitation: 0, total: 0 }
  }

  const airScores = {
    1: 50,
    2: 40,
    3: 30,
    4: 15,
    5: 0,
  }
  const air = airScores[cityData.value.aqi] ?? 0

  let visibility = 0
  if (cityData.value.visibility >= 8) {
    visibility = 30
  } else if (cityData.value.visibility >= 5) {
    visibility = 20
  } else if (cityData.value.visibility >= 2) {
    visibility = 10
  }

  const precipitationWeather = ['Rain', 'Drizzle', 'Thunderstorm', 'Snow']
  const hasPrecipitation = precipitationWeather.includes(cityData.value.weatherMain)
  const precipitation = hasPrecipitation ? 0 : 20
  const calculatedTotal = air + visibility + precipitation

  return {
    air,
    visibility,
    precipitation,
    total: hasPrecipitation ? Math.min(calculatedTotal, 49) : calculatedTotal,
  }
})

const runningScoreLabel = computed(() => {
  if (runningScoreDetails.value.total >= 80) {
    return '좋음'
  }

  if (runningScoreDetails.value.total >= 50) {
    return '보통'
  }

  return '나쁨'
})

const runningScoreClass = computed(() => {
  if (runningScoreDetails.value.total >= 80) {
    return 'score-good'
  }

  if (runningScoreDetails.value.total >= 50) {
    return 'score-normal'
  }

  return 'score-bad'
})

const runningScoreColor = computed(() => {
  if (runningScoreDetails.value.total >= 80) {
    return '#22a879'
  }

  if (runningScoreDetails.value.total >= 50) {
    return '#f59f00'
  }

  return '#e03131'
})

const formatConcentration = (value) => {
  return Number(value).toFixed(1)
}

onMounted(async () => {
  isLoading.value = true

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
  const city = cityList.find((item) => item.id === route.params.cityId)

  if (!city) {
    errorMessage.value = '해당 도시의 정보를 찾을 수 없습니다.'
    isLoading.value = false
    return
  }

  try {
    const WEATHER_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city.q}&appid=${API_KEY}&units=metric&lang=kr`
    const weatherResponse = await axios.get(WEATHER_URL)
    const weatherData = weatherResponse.data

    const POLLUTION_URL = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${API_KEY}`
    const pollutionResponse = await axios.get(POLLUTION_URL)
    const pollutionData = pollutionResponse.data.list[0]

    cityData.value = {
      id: city.id,
      name: city.name,
      visibility: Math.round(weatherData.visibility / 1000),
      weatherMain: weatherData.weather[0].main,
      weatherStatus: weatherData.weather[0].description,
      aqi: pollutionData.main.aqi,
      pm10: pollutionData.components.pm10,
      pm25: pollutionData.components.pm2_5,
      co: pollutionData.components.co,
      no2: pollutionData.components.no2,
      o3: pollutionData.components.o3,
    }
  } catch (error) {
    console.error('대기질 정보 조회 실패:', error)
    errorMessage.value = '대기질 정보를 가져오지 못했습니다. API 키를 확인해주세요.'
  } finally {
    isLoading.value = false
  }
})

const handleGoHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="dust-page">
    <h2>달리기 환경 상세 정보</h2>

    <p v-if="isLoading" class="state-message">대기질 정보를 불러오는 중입니다.</p>

    <div v-else-if="cityData" class="dust-card">
      <h3>{{ cityData.name }}</h3>

      <div class="air-quality-summary">
        <span>현재 대기질</span>
        <el-tag :type="aqiTagType" size="large" effect="dark" round>
          {{ aqiLabel }}
        </el-tag>
        <small>OpenWeather AQI {{ cityData.aqi }}단계</small>
      </div>

      <section class="running-score" :class="runningScoreClass">
        <div class="running-score-progress">
          <el-progress
            type="dashboard"
            :percentage="runningScoreDetails.total"
            :color="runningScoreColor"
            :stroke-width="12"
          >
            <template #default="{ percentage }">
              <strong>{{ percentage }}점</strong>
              <span>{{ runningScoreLabel }}</span>
            </template>
          </el-progress>
        </div>

        <ul>
          <li>
            <span>대기질</span>
            <strong>{{ runningScoreDetails.air }} / 50점</strong>
          </li>
          <li>
            <span>가시거리</span>
            <strong>{{ runningScoreDetails.visibility }} / 30점</strong>
          </li>
          <li>
            <span>강수 여부</span>
            <strong>{{ runningScoreDetails.precipitation }} / 20점</strong>
          </li>
        </ul>

        <p>현재 날씨: {{ cityData.weatherStatus }}</p>
      </section>

      <div class="weather-info">
        <p>
          <span>미세먼지 PM10</span>
          <strong>{{ formatConcentration(cityData.pm10) }}㎍/㎥</strong>
        </p>
        <p>
          <span>초미세먼지 PM2.5</span>
          <strong>{{ formatConcentration(cityData.pm25) }}㎍/㎥</strong>
        </p>
        <p>
          <span>가시거리</span>
          <strong>{{ cityData.visibility }}km</strong>
        </p>
        <p>
          <span>이산화질소 NO₂</span>
          <strong>{{ formatConcentration(cityData.no2) }}㎍/㎥</strong>
        </p>
        <p>
          <span>오존 O₃</span>
          <strong>{{ formatConcentration(cityData.o3) }}㎍/㎥</strong>
        </p>
        <p>
          <span>일산화탄소 CO</span>
          <strong>{{ formatConcentration(cityData.co) }}㎍/㎥</strong>
        </p>
      </div>
    </div>

    <p v-else class="not-found-message">{{ errorMessage }}</p>

    <el-button class="home-btn" type="success" size="large" @click="handleGoHome">
      메인 대시보드로 돌아가기
    </el-button>
  </div>
</template>

<style scoped>
.dust-page {
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
  text-align: center;
}

.dust-page h2 {
  margin-bottom: 20px;
  color: var(--color-heading);
  font-size: 24px;
  font-weight: 700;
}

.dust-card {
  padding: 28px;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(44, 62, 80, 0.08);
}

.dust-card h3 {
  margin-bottom: 20px;
  color: #16865f;
  font-size: 22px;
  font-weight: 700;
}

.state-message,
.not-found-message {
  padding: 24px;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 10px;
}

.air-quality-summary {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 20px;
  padding: 20px;
  color: var(--color-text);
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 10px;
}

.air-quality-summary .el-tag {
  align-self: center;
  height: auto;
  padding: 8px 18px;
  font-size: 20px;
  font-weight: 700;
}

.air-quality-summary small {
  color: var(--color-text);
  opacity: 0.75;
}

.running-score {
  margin-bottom: 20px;
  overflow: hidden;
  background-color: var(--color-background);
  border: 2px solid;
  border-radius: 10px;
}

.running-score > .running-score-progress {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background-color: var(--color-background-soft);
}

.running-score-progress :deep(.el-progress__text) {
  display: flex;
  flex-direction: column;
  gap: 3px;
  color: var(--color-heading);
}

.running-score-progress :deep(.el-progress__text strong) {
  font-size: 24px;
}

.running-score ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0;
  padding: 0;
  list-style: none;
}

.running-score li {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 14px 6px;
  color: var(--color-text);
  border-right: 1px solid var(--color-border);
}

.running-score li:last-child {
  border-right: 0;
}

.running-score li strong {
  color: var(--color-heading);
  font-size: 14px;
}

.running-score > p {
  padding: 10px;
  color: var(--color-text);
  background-color: var(--color-background-soft);
  border-top: 1px solid var(--color-border);
  font-size: 13px;
}

.running-score.score-good {
  border-color: #22a879;
}

.running-score.score-normal {
  border-color: #f59f00;
}

.running-score.score-bad {
  border-color: #e03131;
}

.weather-info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.weather-info p {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.weather-info span {
  color: var(--color-text);
  font-size: 14px;
}

.weather-info strong {
  color: #16865f;
  font-size: 20px;
  font-weight: 700;
}

.home-btn {
  display: flex;
  margin-top: 24px;
  font-weight: 600;
}

@media (max-width: 480px) {
  .running-score ul {
    grid-template-columns: 1fr;
  }

  .running-score li {
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }

  .running-score li:last-child {
    border-bottom: 0;
  }

  .weather-info {
    grid-template-columns: 1fr;
  }
}
</style>
