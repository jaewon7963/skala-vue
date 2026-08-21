<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'

import axios from 'axios'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const isLoading = ref(false)
const forecastList = ref([])

const cityList = [
  {
    id: 'city_01',
    name: '서울',
    q: 'Seoul',
    dust: 'good',
  },
  {
    id: 'city_02',
    name: '수원',
    q: 'Suwon',
    dust: 'normal',
  },
  {
    id: 'city_03',
    name: '부산',
    q: 'Busan',
    dust: 'bad',
  },
  {
    id: 'city_04',
    name: '청주',
    q: 'Cheongju',
    dust: 'bad',
  },
  {
    id: 'city_05',
    name: '광주',
    q: 'Gwangju',
    dust: 'normal',
  },
  {
    id: 'city_06',
    name: '울산',
    q: 'Ulsan',
    dust: 'good',
  },
]

/*
const weatherList = ref([
  {
    id: 'city_01',
    name: '서울',
    temp: 28,
    status: '맑음',
    running_score: { dust: 'good', visible: 50 },
  },
  {
    id: 'city_02',
    name: '수원',
    temp: 24,
    status: '비',
    running_score: { dust: 'good', visible: 30 },
  },
  {
    id: 'city_03',
    name: '부산',
    temp: 26,
    status: '구름',
    running_score: { dust: 'bad', visible: 15 },
  },
  {
    id: 'city_04',
    name: '청주',
    temp: 25,
    status: '맑음',
    running_score: { dust: 'bad', visible: 20 },
  },
  {
    id: 'city_05',
    name: '광주',
    temp: 24,
    status: '구름',
    running_score: { dust: 'normal', visible: 30 },
  },
  {
    id: 'city_06',
    name: '울산',
    temp: 24,
    status: '맑음',
    running_score: { dust: 'good', visible: 40 },
  },
])
*/

const cityData = ref(null)

const displayTemp = computed(() => {
  if (!cityData.value) {
    return null
  }

  const rawTemp = cityData.value.temp

  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }

  return rawTemp
})

const formatTemp = (temp) => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((temp * 9) / 5 + 32)
  }

  return Math.round(temp)
}

const formatDust = (dust) => {
  if (dust === 'good') {
    return '좋음'
  } else if (dust === 'normal') {
    return '보통'
  }

  return '나쁨'
}

const formatForecastDate = (date) => {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(`${date}T00:00:00`))
}

const createDailyForecast = (forecastData, timezone) => {
  const groupedForecast = {}

  for (let i = 0; i < forecastData.length; i++) {
    const item = forecastData[i]
    const localDate = new Date((item.dt + timezone) * 1000).toISOString()
    const date = localDate.slice(0, 10)
    const hour = Number(localDate.slice(11, 13))

    if (!groupedForecast[date]) {
      groupedForecast[date] = []
    }

    groupedForecast[date].push({ ...item, localHour: hour })
  }

  const result = []

  for (const date in groupedForecast) {
    const dailyItems = groupedForecast[date]
    const temperatures = dailyItems.map((item) => item.main.temp)
    const representative = dailyItems.reduce((closest, item) => {
      return Math.abs(item.localHour - 12) < Math.abs(closest.localHour - 12) ? item : closest
    })

    result.push({
      date,
      tempMin: Math.min(...temperatures),
      tempMax: Math.max(...temperatures),
      status: representative.weather[0].description,
      icon: representative.weather[0].icon,
      rainProbability: Math.round(representative.pop * 100),
    })
  }

  return result.slice(0, 5)
}

onMounted(async () => {
  isLoading.value = true

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  try {
    const cityId = route.params.cityId

    for (let i = 0; i < cityList.length; i++) {
      const city = cityList[i]

      if (city.id !== cityId) {
        continue
      }

      const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city.q}&appid=${API_KEY}&units=metric&lang=kr`

      const response = await axios.get(URL)
      const data = response.data

      const weatherItem = {
        id: city.id,
        name: city.name,
        temp: data.main.temp,
        feelsLike: data.main.feels_like,
        tempMin: data.main.temp_min,
        tempMax: data.main.temp_max,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        status: data.weather[0].description,
        weatherMain: data.weather[0].main,
        windSpeed: data.wind.speed,
        clouds: data.clouds.all,

        running_score: {
          dust: city.dust,
          visible: Math.round(data.visibility / 1000),
        },
      }

      cityData.value = weatherItem

      const FORECAST_URL = `https://api.openweathermap.org/data/2.5/forecast?q=${city.q}&appid=${API_KEY}&units=metric&lang=kr`
      const forecastResponse = await axios.get(FORECAST_URL)

      forecastList.value = createDailyForecast(
        forecastResponse.data.list,
        forecastResponse.data.city.timezone,
      )

      break
    }
  } catch (error) {
    console.error('상세 날씨 조회 실패:', error)
    alert('상세 날씨 정보를 가져오지 못했습니다.')
  } finally {
    isLoading.value = false
  }
})
const handleGoHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="detail-page">
    <header class="detail-header">
      <p class="eyebrow">WEATHER DETAIL</p>
      <h2>지역별 상세 기상 관측 정보</h2>
      <p>선택한 도시의 현재 날씨를 확인해보세요.</p>
    </header>

    <p v-if="isLoading" class="state-message">상세 날씨 정보를 불러오는 중입니다.</p>

    <div v-else-if="cityData" class="detail-weather-section">
      <div class="city-summary">
        <div>
          <span class="city-code">{{ cityData.id }}</span>
          <h3>{{ cityData.name }}</h3>
          <p>{{ cityData.status }}</p>
        </div>

        <strong class="current-temp">{{ displayTemp }}{{ configStore.unitSymbol }}</strong>
      </div>

      <div class="weather-grid">
        <div class="weather-item">
          <span>체감 기온</span>
          <strong>{{ formatTemp(cityData.feelsLike) }}{{ configStore.unitSymbol }}</strong>
        </div>
        <div class="weather-item">
          <span>최저 / 최고</span>
          <strong>
            {{ formatTemp(cityData.tempMin) }} / {{ formatTemp(cityData.tempMax)
            }}{{ configStore.unitSymbol }}
          </strong>
        </div>
        <div class="weather-item">
          <span>습도</span>
          <strong>{{ cityData.humidity }}%</strong>
        </div>
        <div class="weather-item">
          <span>기압</span>
          <strong>{{ cityData.pressure }}hPa</strong>
        </div>
        <div class="weather-item">
          <span>풍속</span>
          <strong>{{ cityData.windSpeed }}m/s</strong>
        </div>
        <div class="weather-item">
          <span>구름</span>
          <strong>{{ cityData.clouds }}%</strong>
        </div>
        <div class="weather-item">
          <span>미세먼지</span>
          <strong>{{ formatDust(cityData.running_score.dust) }}</strong>
        </div>
        <div class="weather-item">
          <span>가시거리</span>
          <strong>{{ cityData.running_score.visible }}km</strong>
        </div>
      </div>

      <section v-if="forecastList.length > 0" class="forecast-section">
        <h3>5일 날씨 예보</h3>

        <div class="forecast-list">
          <article v-for="forecast in forecastList" :key="forecast.date" class="forecast-card">
            <strong class="forecast-date">{{ formatForecastDate(forecast.date) }}</strong>
            <img
              :src="`https://openweathermap.org/img/wn/${forecast.icon}@2x.png`"
              :alt="forecast.status"
            />
            <p class="forecast-status">{{ forecast.status }}</p>
            <p class="forecast-temp">
              <span class="min-temp"
                >{{ formatTemp(forecast.tempMin) }}{{ configStore.unitSymbol }}</span
              >
              <span>/</span>
              <span class="max-temp"
                >{{ formatTemp(forecast.tempMax) }}{{ configStore.unitSymbol }}</span
              >
            </p>
            <p class="forecast-rain">강수 확률 {{ forecast.rainProbability }}%</p>
          </article>
        </div>
      </section>
    </div>

    <p v-else class="state-message error-message">해당 도시 정보를 찾을 수 없습니다.</p>

    <button class="home-btn" @click="handleGoHome">메인 대시보드로 돌아가기</button>
  </div>
</template>

<style scoped>
.detail-page {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
}

.detail-header {
  margin-bottom: 22px;
  text-align: center;
}

.detail-header .eyebrow {
  margin-bottom: 4px;
  color: #22a879;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.detail-header h2 {
  margin-bottom: 6px;
  color: var(--color-heading);
  font-size: 26px;
  font-weight: 700;
}

.detail-header > p:last-child {
  color: var(--color-text);
}

.detail-weather-section {
  overflow: hidden;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(44, 62, 80, 0.1);
}

.city-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 26px 30px;
  color: white;
  background: linear-gradient(135deg, #22a879, #16865f);
}

.city-code {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  opacity: 0.8;
}

.city-summary h3 {
  margin: 2px 0;
  font-size: 28px;
  font-weight: 700;
}

.city-summary p {
  font-size: 15px;
}

.current-temp {
  font-size: 42px;
  font-weight: 700;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  background-color: var(--color-border);
}

.weather-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 22px;
  background-color: var(--color-background-soft);
}

.weather-item span {
  color: var(--color-text);
  font-size: 14px;
}

.weather-item strong {
  color: var(--color-heading);
  font-size: 16px;
  font-weight: 700;
  text-align: right;
}

.forecast-section {
  padding: 26px 22px;
  border-top: 1px solid var(--color-border);
}

.forecast-section h3 {
  margin-bottom: 18px;
  color: var(--color-heading);
  font-size: 20px;
  font-weight: 700;
  text-align: center;
}

.forecast-list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.forecast-card {
  padding: 16px 8px;
  text-align: center;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 10px;
}

.forecast-card img {
  display: block;
  width: 64px;
  height: 64px;
  margin: 2px auto;
}

.forecast-date {
  color: var(--color-heading);
  font-size: 14px;
}

.forecast-status,
.forecast-rain {
  color: var(--color-text);
  font-size: 13px;
}

.forecast-temp {
  display: flex;
  justify-content: center;
  gap: 5px;
  margin: 8px 0;
  font-size: 14px;
  font-weight: 700;
}

.min-temp {
  color: #2684ff;
}

.max-temp {
  color: #e45858;
}

.state-message {
  padding: 34px 20px;
  text-align: center;
  background-color: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
}

.error-message {
  color: #c14444;
}

.home-btn {
  display: block;
  margin: 24px auto 0;
  padding: 11px 22px;
  color: white;
  background-color: #22a879;
  border: 0;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.2s;
}

.home-btn:hover {
  background-color: #16865f;
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .detail-header h2 {
    font-size: 22px;
  }

  .city-summary {
    padding: 22px;
  }

  .current-temp {
    font-size: 34px;
  }

  .weather-grid {
    grid-template-columns: 1fr;
  }

  .forecast-list {
    grid-template-columns: 1fr;
  }

  .forecast-card {
    display: grid;
    grid-template-columns: 1fr 64px 1fr;
    align-items: center;
    padding: 8px 14px;
  }

  .forecast-card img {
    grid-column: 2;
    grid-row: 1 / span 2;
  }

  .forecast-status,
  .forecast-rain {
    text-align: right;
  }

  .forecast-temp {
    justify-content: flex-start;
    margin: 0;
  }
}
</style>
