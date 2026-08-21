import { defineStore } from 'pinia'

export const useConfigStore = defineStore('config', {
  state: () => ({
    unit: 'celsius',
    theme: 'light',
  }),

  getters: {
    unitSymbol: (state) => {
      return state.unit === 'celsius' ? '℃' : '℉'
    },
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
})
