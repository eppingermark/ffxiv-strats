<template>
  <div>
    <h1 class="text-2xl">
      {{ name }}
      <span class="text-zinc-500">[{{ short }}]</span>
    </h1>
  </div>
</template>

<script lang="ts" setup>
defineProps<{name: string, short: string}>()
</script>
