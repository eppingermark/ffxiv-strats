<template>
  <div class="flex flex-col gap-4">
    <h3 class="text-lg font-medium">{{ name }}</h3>

    <slot />
  </div>
</template>

<script lang="ts" setup>
defineProps<{name: string}>()
</script>

