<template>
  <div class="h-full w-full flex flex-col gap-8">
    <h1 class="px-16 pt-16 cursor-pointer flex justify-center" @click="emit('skip', 'start')">Go to Start</h1>

    <div class="w-full h-full px-16 pb-16 flex flex-row">
      <div class="h-full">
        <div class="h-full w-4 rounded-full bg-zinc-900 overflow-hidden flex flex-col">
          <div
            v-for="phase in props.data"
            class="w-full transition-colors"
            :style="{
              'background-color': completed.includes(phase.id) ? phase.color : '',
              'height': phase.percentage + '%'
            }"
          />
        </div>
      </div>
      <div class="h-full w-full">
        <div
          v-for="phase in props.data"
          :style="{
            'border-top': '2px solid ' + (completed.includes(phase.id) ? phase.color : '#18181b'),
            'height': phase.percentage + '%'
          }"
          class="border-t-2 h-20p-c p-4 relative transition-colors"
        >
          <div class="flex" :class="{'flex-col gap-2': phase.percentage >= 10, 'flex-row justify-between': phase.percentage < 10}">
            <h2 class="cursor-pointer z-10" @click="emit('skip', phase.id)">{{ phase.title }}</h2>

            <p v-if="phase.hasSim" class="text-zinc-400 cursor-pointer" @click="emit('skip', phase.id + '-fight')">
              Go to Fight Simulator
            </p>
          </div>

          <img
            :src="phase.image"
            class="h-full absolute top-0 right-0 transition-all pt-8"
            :style="{
              'filter': completed.includes(phase.id) ? '' : 'grayscale(100%)'
            }">
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
interface Props {
  data: {
    title: string,
    color: string,
    image: string,
    percentage: number,
    id: string,
    hasSim?: boolean
  }[],
  completed: string[]
}

const props = defineProps<Props>()
const emit = defineEmits(['skip'])
</script>
