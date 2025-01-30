<template>
  <div class="p-4 whitespace-pre-wrap bg-zinc-900 border border-zinc-800 font-mono rounded-md relative break-all">
    <div ref="code">
      <slot />
    </div>

    <button
      class="
        absolute
        right-2
        bottom-2
        bg-zinc-950
        rounded-md
        border
        border-zinc-800
        w-8
        h-8
        flex
        justify-center
        items-center
        hover:bg-zinc-900
        active:bg-zinc-800
        transition-colors
      "
      @click="onClick"
    >
      <Icon name="material-symbols:content-copy-outline-rounded" size="20" />
    </button>
  </div>
</template>

<script lang="ts" setup>
const code = useTemplateRef('code')

const onClick = () => {
  navigator.clipboard.writeText(code.value?.innerText || '')
}
</script>
