<template>
  <div class="flex flex-row gap-4 items-center">
    <h2 class="text-xl font-semibold" :id="id"><slot /></h2>
    <Icon name="material-symbols:link-rounded" size="20" class="text-zinc-600 cursor-pointer" @click="copyPath" />
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  id: string
}>()

const copyPath = () => {
  navigator.clipboard.writeText(window.location.origin + window.location.pathname + '#' + props.id)
}
</script>

<style>

</style>
