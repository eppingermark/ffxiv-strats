import { defineStore } from 'pinia'


export const useStratstoreStore = defineStore('Stratstore', () => {
  const selectedStrat = ref<string>('')

  return {
    selectedStrat
  }
}, { persist: true })
