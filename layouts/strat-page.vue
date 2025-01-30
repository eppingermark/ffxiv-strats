<template>
  <div class="w-full h-screen bg-zinc-950 flex flex-row text-zinc-50 overflow-hidden">
    <div id="guideElement" class="h-screen w-full xl:w-2/3 pt-16 pb-32 overflow-y-scroll rtl">
      <NuxtLink class="absolute left-4 top-4 text-zinc-400 hover:text-zinc-200 transition-colors flex flex-row items-center cursor-pointer z-30" to="/">
        <!-- Due to the RTL (for the scroll bar) stuff in here has to be swapped around -->
        <span class="hidden md:flex">Go Back</span>

        <Icon name="material-symbols:chevron-left-rounded" size="30" />
      </NuxtLink>

      <slot name="header" />

      <slot />
    </div>

    <div class="w-1/3 border-l-2 border-l-zinc-900 relative hidden xl:flex">
      <div class="absolute w-full h-full">
        <slot name="progress" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
onMounted(() => {
  addEventListener('keydown', (e: KeyboardEvent) => {
    if ((!document.activeElement || document.activeElement == document.querySelector('body')) && e.key == 'Escape') {
      useRouter().push('/')
    }
  })
})
</script>

<style>
.rtl {
  direction: rtl;
}

.ltr {
  direction: ltr;
}
</style>
