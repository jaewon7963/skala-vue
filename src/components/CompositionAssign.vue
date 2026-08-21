<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

const text_city = ref('')
const selectedCityInfo = ref('')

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

const city_clicked = (item) => {
  text_city.value = item.name
  selectedCityInfo.value = `${item.name}이 선택되었습니다.`
}

const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

const cal_runningScore = (weather) => {
  let dustScore
  let visibleScore

  if (weather.running_score.dust === 'good') {
    dustScore = 50
  } else if (weather.running_score.dust === 'normal') {
    dustScore = 30
  } else {
    dustScore = 10
  }

  if (weather.running_score.visible >= 40) {
    visibleScore = 50
  } else if (weather.running_score.visible >= 25) {
    visibleScore = 30
  } else if (weather.running_score.visible >= 10) {
    visibleScore = 10
  } else {
    visibleScore = 0
  }

  return dustScore + visibleScore
}

const showRunningDetail = (item) => {
  let dust
  if (item.running_score.dust === 'bad') {
    dust = '나쁨'
  } else if (item.running_score.dust === 'normal') {
    dust = '보통'
  } else {
    dust = '좋음'
  }

  window.alert(`미세먼지 : ${dust} , 가시거리 : ${item.running_score.visible}km`)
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
    <h1>과제 2 : 날씨 (컴포지션)</h1>
    <hr class="horizon_line" />
    <div class="city_search">
      <h3>도시 검색</h3>
      <input type="text" v-model.lazy="text_city" placeholder="검색할 도시 이름 입력" />
      <p>
        검색 중인 도시: <strong>{{ selectedCityInfo }}</strong>
      </p>
    </div>

    <div class="weather_list-section">
      <h3>지역별 날씨 현황</h3>
      <p v-if="text_city != '' && filteredWeatherList.length === 0">
        검색 결과와 일치하는 도시가 없습니다.
      </p>
      <div
        class="weather-card"
        v-for="item in filteredWeatherList"
        :key="item.id"
        @click="city_clicked(item)"
      >
        <p>{{ item.name }} ({{ item.status }})</p>
        <p>현재 기온 : {{ item.temp }}</p>
        <button class="describe_btn" @click.stop="showDetail(item.name, item.status)">
          상세보기
        </button>

        <label v-if="item.temp >= 25" style="background-color: red">더움 ! (25도 이상)</label>

        <label v-else style="background-color: skyblue"> 선선함 (25도 미만) </label>

        <p>
          달리기 점수 :
          <span
            v-if="item.status === '비'"
            style="background-color: red; border-radius: 5px; color: white"
            @click.stop="showRunningDetail(item)"
            >나쁨</span
          >
          <span
            v-else-if="cal_runningScore(item) >= 80"
            style="background-color: aqua; border-radius: 5px; color: white"
            @click.stop="showRunningDetail(item)"
            >좋음</span
          >
          <span
            v-else-if="cal_runningScore(item) >= 50"
            style="background-color: green; border-radius: 5px; color: white"
            @click.stop="showRunningDetail(item)"
            >보통</span
          >
          <span
            v-else
            style="background-color: red; border-radius: 5px; color: white"
            @click.stop="showRunningDetail(item)"
            >나쁨</span
          >
        </p>
      </div>
    </div>

    <div class="guide-section">
      <p>카드를 클릭하거나 검색해 보세요 !</p>
    </div>
  </div>
</template>

<style scoped>
.assign-section {
  width: 1000px;

  margin: 70px;
  padding: 50px;
  box-sizing: border-box;
}

.city_search {
  background-color: #f7f8f9;
  color: black;

  padding: 25px;
  margin-top: 10px;
  margin-bottom: 25px;

  border: 1px solid #e1e4e7;
  border-radius: 12px;

  box-sizing: border-box;
}

.city_search input {
  width: 90%;
  height: 42px;
  padding: 0 12px;
  font-size: 17px;
  box-sizing: border-box;
}

.weather_list-section {
  background-color: #f7f8f9;
  color: black;

  padding: 25px;
  margin-bottom: 25px;

  border: 1px solid #e1e4e7;
  border-radius: 12px;

  box-sizing: border-box;
}

.weather-card {
  position: relative;

  width: 100%;
  min-height: 145px;

  margin-bottom: 15px;
  padding: 20px;

  background-color: white;

  border: 1px solid #d7dde1;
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

.describe_btn {
  position: absolute;
  top: 22px;
  right: 18px;

  padding: 10px 17px;

  background-color: white;
  border: 2px solid #888;

  font-size: 16px;
  cursor: pointer;
}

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
