<script setup>
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'

const router = useRouter()

const text_city = ref('')
const selectedCityInfo = ref('')

const weatherList = ref([])
const isLoading = ref(false)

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

const handleFetchWeather = async () => {
  isLoading.value = true

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  try {
    const result = []

    for (let i = 0; i < cityList.length; i++) {
      const city = cityList[i]
      const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city.q}&appid=${API_KEY}&units=metric&lang=kr`

      const response = await axios.get(URL)

      const data = response.data
      const weatherItem = {
        id: city.id,
        name: city.name,
        temp: data.main.temp,
        status: data.weather[0].main,
        running_score: {
          dust: city.dust,
          visible: data.visibility,
        },
      }
      result.push(weatherItem)
    }
    weatherList.value = result
  } catch (error) {
    console.error('에러 발생 !', error)
    alert('데이터를 못 가져왔어요. API 키를 확인해주세요')
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  handleFetchWeather()
})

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

const city_clicked = (item) => {
  text_city.value = item.name
  selectedCityInfo.value = `${item.name}이 선택되었습니다.`
}

const updateQuery = (value) => {
  text_city.value = value
  selectedCityInfo.value = ''
}

const showDetail = (item) => {
  router.push({
    name: 'WeatherDetail',
    params: {
      cityId: item.id,
    },
  })
}

const showRunningDetail = (item) => {
  router.push({
    name: 'WeatherDust',
    params: {
      cityId: item.id,
    },
  })
}

const filteredWeatherList = computed(() => {
  const result = []

  for (let i = 0; i < weatherList.value.length; i++) {
    const item = weatherList.value[i]

    if (item.name.includes(text_city.value)) {
      result.push(item)
    }
  }
  return result
})

watch(selectedCityInfo, (newValue) => {
  console.log(`[Watch 감지] 상태바 문구가 업데이트됐습니다. ${newValue}`)
})

watchEffect(() => {
  console.log(
    `[watchEffect 자동 호출] 검색어 ${text_city.value}에 해당하는 데이터를 필터링합니다 !`,
  )
})
</script>

<template>
  <div class="assign-section">
    <BaseDashboardCard>
      <SearchBar
        :current-query="text_city"
        :weather-selected="selectedCityInfo"
        @update-query="updateQuery"
      />
    </BaseDashboardCard>
    <BaseDashboardCard>
      <h3>지역별 날씨 현황</h3>
      <WeatherCard
        v-for="item in filteredWeatherList"
        :key="item.id"
        :city-item="item"
        @city_clicked="city_clicked"
        @show-detail="showDetail"
        @show-running-detail="showRunningDetail"
      />
      <p v-if="text_city != '' && filteredWeatherList.length === 0">
        검색 결과와 일치하는 도시가 없습니다.
      </p>
    </BaseDashboardCard>

    <div class="guide-section">
      <p>카드를 클릭하거나 검색해보세요</p>
    </div>
  </div>
</template>

<style scoped>
.guide-section {
  width: 100%;
  padding: 20px;

  background-color: rgba(172, 255, 47, 0.531);
  color: rgb(0, 118, 0);

  border-radius: 10px;
  font-size: 15px;
  font-weight: bold;
  text-align: center;
}
</style>
