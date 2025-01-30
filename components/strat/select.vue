<template>
  <div v-on-click-outside="onOutside" class="flex flex-row gap-4 justify-between items-center border border-zinc-800 px-4 py-2 cursor-pointer rounded-md min-w-64 relative select-none" @click="toggleMenu">
    <div class="flex flex-row gap-4 items-center">
      <img v-if="selectedStrat?.image" :src="selectedStrat.image" class="h-7">

      {{ selectedStrat?.name || 'Select a strat set...' }}
    </div>

    <Icon name="material-symbols:keyboard-arrow-down-rounded" class="text-zinc-500 transition-all" :class="{'rotate-180': instantOpen}" size="30" />

    <div v-if="menuOpen" class="absolute bg-zinc-900 w-full top-14 left-0 rounded-md border border-zinc-800 transition-opacity z-20" :style="menuStyle">
      <div v-for="stratset in chosenStrats" class="p-4 flex flex-row gap-4" @click="selectStratSet(stratset)">
        <img v-if="stratset.image" :src="stratset.image" class="max-h-6">

        {{ stratset.name }}
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { vOnClickOutside } from '@vueuse/components'
import { useStratstoreStore } from '~/store/stratstore';

const emit = defineEmits(['select'])
const props = defineProps<{availableStrats: any[]}>()
const { selectedStrat: selectedStratStore } = storeToRefs(useStratstoreStore())

interface StratSet {
  name: string,
  image: string,
  value: any
}

const existingStrats: StratSet[] = [
  {
    name: 'None',
    image: '',
    value: undefined
  },
  {
    name: 'NAUR',
    image: '/assets/misc/naur.png',
    value: 'naur'
  },
  {
    name: 'LPdU',
    image: '/assets/misc/lpdu.png',
    value: 'lpdu'
  }
]

const chosenStrats = [] as StratSet[]
props.availableStrats.push(undefined)

existingStrats.forEach(strat => {
  if (props.availableStrats.includes(strat.value)) {
    chosenStrats.push(strat)
  }
})

let selectedStrat: Ref<StratSet> = defineModel({ default: { name: 'Select a strat', image: '', value: undefined } })
const instantOpen = ref(false)
const menuOpen = ref(false)
const menuStyle = reactive({opacity: 0})
let isOpening = false

const toggleMenu = () => {
  if (isOpening) return;
  isOpening = true

  if (menuOpen.value) {
    menuStyle.opacity = 0

    setTimeout(() => {
      menuOpen.value = false
      isOpening = false
    }, 300)
  } else {
    menuOpen.value = true

    setTimeout(() => {
      menuStyle.opacity = 1
      isOpening = false
    }, 100)
  }

  instantOpen.value = !instantOpen.value
}

const onOutside = () => {
  if (menuOpen.value) toggleMenu();
}

const selectStratSet = (set: StratSet) => {
  emit('select', set)
  selectedStrat.value = set
  selectedStratStore.value = set.value
  toggleMenu()
}

onMounted(() => {
  selectedStrat.value = existingStrats.find(strat => strat.value === selectedStratStore.value) || { name: 'Select a strat', image: '', value: undefined }
})
</script>

<style>

</style>
