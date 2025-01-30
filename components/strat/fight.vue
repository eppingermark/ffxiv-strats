<template>
  <div v-if="!isLoaded">
    <button 
      class="w-full bg-zinc-950 py-2 px-4 rounded-md border border-zinc-800 hover:bg-zinc-900 active:bg-zinc-800"
      @click="loadSimulator"
    >
      Load Fight Simulator
    </button>
  </div>

  <div v-else class="border border-zinc-800 bg-zinc-900 rounded-md flex flex-row overflow-hidden" :class="{ 'fixed inset-0 z-50': isFullscreen }">
    <div class="w-full 2xl:w-1/5 border-r border-zinc-800 p-4 hidden overflow-y-auto overflow-x-hidden 2xl:flex flex-col" 
         :style="!isFullscreen ? 'direction: rtl; max-height: 94.6vh' : 'direction: rtl;'">
      <h1 class="text-xl font-bold" style="direction: ltr;">Timeline</h1>

      <ul class="mt-4 gap-2 flex flex-col" style="direction: ltr;">
        <li v-for="(step, index) in timelineItems" class="cursor-pointer hover:underline select-none" style="direction: ltr;" :class="{'underline': index == currentStep}" @click="changeStep(step.id)">
          {{ step.name }}
        </li>
      </ul>
    </div>

    <div class="w-full 2xl:w-4/5 flex" :class="isFullscreen ? 'flex-row' : 'flex-col'">
      <div ref="battlefield" class="relative p-8 py-12 flex justify-center items-center aspect-square">
        <h1 v-if="timelineItems[currentStep]" class="absolute top-2 text-2xl font-bold z-50">{{ timelineItems[currentStep].name }}</h1>

        <button
          class="absolute bottom-4 left-4 bg-zinc-950 aspect-square flex justify-center items-center p-2 rounded-md border border-zinc-800 hover:bg-zinc-900 active:bg-zinc-800 z-50"
          @click="changeByStepNumber(currentStep - 1)"
        >
          <Icon name="material-symbols:keyboard-arrow-up-rounded" size="20" class="-rotate-90" />
        </button>

        <button
          class="absolute bottom-4 right-4 bg-zinc-950 aspect-square flex justify-center items-center p-2 rounded-md border border-zinc-800 hover:bg-zinc-900 active:bg-zinc-800 z-50"
          @click="changeByStepNumber(currentStep + 1)"
        >
          <Icon name="material-symbols:keyboard-arrow-up-rounded" size="20" class="rotate-90" />
        </button>

        <button
          class="absolute top-4 right-4 bg-zinc-950 aspect-square flex justify-center items-center p-2 rounded-md border border-zinc-800 hover:bg-zinc-900 active:bg-zinc-800 z-50"
          @click="toggleFullscreen"
        >
          <Icon v-if="!isFullscreen" name="material-symbols:fullscreen" size="20" />
          <Icon v-else name="material-symbols:fullscreen-exit" size="20" />
        </button>
      </div>

      <div class="p-4 overflow-y-auto flex flex-col gap-4 border-zinc-800"
           :class="isFullscreen ? 'border-l' : 'h-32 border-t'"
           v-html="exp">
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import FightSimulator from '~/fight_simulator/main';
import type Step from '~/fight_simulator/Step';
import '~/fight_simulator/styles.css'

const fightSim = new FightSimulator()
const battlefield = useTemplateRef('battlefield')

const exp = ref('')
const currentStep = ref(0)
const timelineItems = ref([] as Step[])
const isFullscreen = ref(false)
const isLoaded = ref(false)

const setup = (func: (sim: FightSimulator) => void) => {
  func(fightSim)
  timelineItems.value = fightSim.getSteps()
}

const loadSimulator = () => {
  isLoaded.value = true
  nextTick(() => {
    fightSim.apply(battlefield.value as HTMLDivElement)
    if (timelineItems.value.length > 0) {
      changeStep(timelineItems.value[0].id)
    }
  })
}

const changeStep = (id: string) => {
  currentStep.value = timelineItems.value.indexOf(timelineItems.value.find(x => x.id == id) as Step)
  fightSim.changeStep(id)
}

const changeByStepNumber = (num: number) => {
  if (num == -1) {
    num = timelineItems.value.length - 1
  } else if (num == timelineItems.value.length) {
    num = 0
  }

  changeStep(timelineItems.value[num].id)
}

const onStepChange = (step: Step) => {
  exp.value = step.explanation
}

const toggleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value

  fightSim.unload()
  nextTick(() => {
    fightSim.apply(battlefield.value as HTMLDivElement)
    fightSim.changeStep(timelineItems.value[currentStep.value].id)
  })
}

fightSim.connectOnStepChange(onStepChange)

onBeforeUnmount(() => {
  fightSim.unload()
})

defineExpose({
  setup
})
</script>

<style>
.aspect-ratio-fight {
  aspect-ratio: 177/868;
}
</style>
