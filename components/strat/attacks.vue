<template>
  <div class="flex flex-col gap-8">
    <h3 class="text-lg font-medium">Attacks</h3>

    <div v-for="(attack, iter) in data" class="flex flex-col md:flex-row gap-4 border-b border-zinc-900 pb-8 md:border-b-0 items-start">
      <img
        v-if="iter % 2 == 0 || ['', 'sm'].includes(activeBreakpoint)"
        :src="attack.image"
        class="border-2 h-auto w-auto"
        :style="breakpoints.isGreaterOrEqual('md') ? 'max-width: 33%;' : ''"
        :class="{
          'border-orange-700': attack.type == 'Physical',
          'border-purple-700': attack.type == 'Magical',
          'border-blue-700': attack.type == 'Other',
        }"
      />

      <div class="w-full flex flex-col gap-4">
        <span class="flex flex-row gap-2 items-center">
          <Icon v-if="attack.type == 'Physical'" class="text-orange-700" name="mingcute:sword-line" size="20" />
          <Icon v-else-if="attack.type == 'Magical'" class="text-purple-700" name="mingcute:magic-3-line" size="20" />
          <h3
            class="text-lg"
            :class="{
              'text-orange-700': attack.type == 'Physical',
              'text-purple-700': attack.type == 'Magical',
              'text-blue-700': attack.type == 'Other',
            }"
          >{{ attack.name }}</h3>
        </span>

        <div class="w-full flex flex-col gap-4" v-html="attack.content" />
      </div>

      <img
        v-if="iter % 2 != 0 && !['', 'sm'].includes(activeBreakpoint)"
        :src="attack.image"
        class="border-2 h-auto w-auto"
        style="max-width: 33%;"
        :class="{
          'border-orange-700': attack.type == 'Physical',
          'border-purple-700': attack.type == 'Magical',
          'border-blue-700': attack.type == 'Other',
        }"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { breakpointsTailwind } from '@vueuse/core';

defineProps<{data: {
  name: string,
  image: string,
  type: string,
  content: string
}[]}>()



const breakpoints = useBreakpoints(breakpointsTailwind)
const activeBreakpoint = breakpoints.active()
</script>
