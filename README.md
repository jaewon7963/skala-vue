# 과제 #1

새롭게 추가한 내용 : 달리기 점수(running_score)

```
  {
    id: 'city_01',
    name: '서울',
    temp: 28,
    status: '맑음',
    running_score: { dust: 'good', visible: 50 },
  },
```

```
const cal_runningScore = (weather) => {
  let dustScore = 0
  let visibleScore = 0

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
```

기존의 배열에, running_score라는 배열 객체를 추가하였습니다.
미세먼지와 가시거리를 기준으로, 임의 구간별로 점수를 매깁니다.

80점 이상이면 좋음, 50점 이상은 보통 나머지는 나쁨입니다.

- 비가 오는 경우엔 무조건 나쁨 입니다.

```
<p>
  달리기 점수 :
  <span
    v-if="item.status === '비'"
    style="background-color: red; border-radius: 5px; color: white"
    >나쁨</span
  >
  <span
    v-else-if="cal_runningScore(item) >= 80"
    style="background-color: aqua; border-radius: 5px; color: white"
    >좋음</span
  >
  <span
    v-else-if="cal_runningScore(item) >= 50"
    style="background-color: green; border-radius: 5px; color: white"
    >보통</span
  >
  <span v-else style="background-color: red; border-radius: 5px; color: white">나쁨</span>
</p>
```

++ 또 추가된 내용..
달리기 점수를 누르면, 세부항목(미세먼지, 가시거리)을 표시하는 알람을 발생시킵니다.

```
const showRunningDetail = (item) => {
  let dust = ''
  if (item.running_score.dust === 'bad') {
    dust = '나쁨'
  } else if (item.running_score.dust === 'normal') {
    dust = '보통'
  } else {
    dust = '좋음'
  }

  window.alert(`미세먼지 : ${dust}\n
                가시거리 : ${item.running_score.visible}km`)
}
```

마찬가지로, 기존에 작성된 달리기 점수 표시용 span에 온 클릭을 추가해줬습니다 ! + 부모 이벤트(도시 선택)이 발생하지 않게, 버블링을 막았습니다.

```
<span
.....
@click.stop="showRunningDetail(item)"좋음</span>
```

# 과제 #2
과제 #2의 개인적으로 추가한 기능을 넣으려고 했으나, 이후의 과제, 특히 라우터를 수행하면서 구조가 바뀌게되어 예제코드를 참고해서 어떻게 작성해야할지 어려워서

구현하지 못했습니다....

# 과제 #3

다크모드 / 라이트모드를 변경하는 토글 버튼을 추가하였습니다.
주로 작성된 내용들은 CSS라서, 이 부분은 Codex에게 전적 위임했습니다...

```
  state: () => ({

    theme: 'light',
  }),

  getters: {

    themeButtonLabel: (state) => {
      return state.theme === 'light' ? '다크 모드' : '라이트 모드'
    },

    isDarkMode: (state) => {
      return state.theme === 'dark'
    },
  },

  actions: {
    toggleUnit() {
      this.unit = this.unit === 'celsius' ? 'fahrenheit' : 'celsius'
    },

    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
    },
  },
```

섭씨 / 화씨를 변경하는 기능을 구현하기 위해 작성된 configStore.js 에 위와 같이
state, getters, actions의 항목들을 작성했습니다.

# 과제 #4

Alert로 달리기 점수를 나타내는 기능을 새로운 vue를 작성하였습니다.

```
    {
      path: '/weather/:cityId/dust',
      name: 'WeatherDust',
      component: () => import('@/views/WeatherDustView.vue'),
    },
```

```
onMounted(() => {
  cityData.value = weatherList.find((item) => item.id === route.params.cityId) ?? null
})
```

WeatherDetailView 처럼, 도시 ID를 기반으로 Mount 시점에 해당되는 도시 객체를 선택하게 작성하였습니다.

현재는 Mockup 데이터를 사용해서 미세먼지와, 가시거리를 표시하고 있습니다.

# 과제 #5

기존에 Mockup으로만 작성되어 있던 미세먼지 점수를, 실제 API를 가져와서 표시하는 기능을 추가하였습니다.

```
const cityList = [
  { id: 'city_01', name: '서울', q: 'Seoul' },
  { id: 'city_02', name: '수원', q: 'Suwon' },
  { id: 'city_03', name: '부산', q: 'Busan' },
  { id: 'city_04', name: '청주', q: 'Cheongju' },
  { id: 'city_05', name: '광주', q: 'Gwangju' },
  { id: 'city_06', name: '울산', q: 'Ulsan' },
]

```

또한, 기존의 달리기 점수 채점 방식(미세먼지 + 가시거리, 우천 여부) 기준을 보다 자세하게 작성하였습니다.

```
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
```

API는 Openweather의 airpollution 을 사용했습니다.

# 과제 #6

외부 UI 라이브러리로 Element Plus를 선정하여 적용하였습니다.
`ElProgress`: 실제 달리기 점수를 원형 그래프로 표시
`ElTag`: OpenWeather AQI 대기질 등급을 상태별 색상으로 표시
`ElButton`: 날씨 상세보기, 달리기 점수 확인 및 메인 화면 이동에 적용
