<template>
  <div class="border border-zinc-700 bg-zinc-800 rounded-md flex flex-row text-zinc-50 relative">
    <Icon name="material-symbols:search-rounded" class="m-2 text-zinc-400" size="36" />

    <input ref="input" class="w-full text-3xl border-0 bg-zinc-800 outline-none p-2" placeholder="Search Fights" @input="onSearchInput" v-model="searchValue" autofocus>

    <div v-if="results.length >= 1" class="absolute w-full top-14 border border-zinc-800 bg-zinc-900 z-20 rounded-md text-2xl">
      <div v-for="result in results" class="hover:bg-zinc-800 p-4 cursor-pointer rounded-md" @click="goToRoute(result.name)">
        {{ result.name }}

        <span v-if="result.abbreviation" class="text-zinc-600">
          [{{ result.abbreviation }}]
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
type StratRoute = { name: string, abbreviation: string | undefined }
const strats: Record<string, StratRoute> = {}
const routeMap: Record<string, string> = {}
const searchValue = ref('')
const results = ref([] as StratRoute[])
const inputElement = useTemplateRef('input')

useRouter().options.routes.forEach(route => {
  if (!route.meta?.stratAlias || !route.meta?.realName) {
    return
  }

  const aliases = route.meta.stratAlias as string[]
  const realName = route.meta.realName as string
  const abbreviation = route.meta?.abbreviation as string | undefined

  aliases.forEach(alias => {
    strats[alias] = { name: realName, abbreviation: abbreviation || undefined }
  })

  routeMap[realName] = route.path
})

// searches precisely for words, use these first
const preciseSearch = (value: string) => {
  return Object.keys(strats).filter(name => {
    return name.toLowerCase().includes(value.toLowerCase().trim())
  })
}

// stripped of special characters
const semiPreciseSearch = (value: string) => {
  const cleanedValue = value.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase();

  return Object.keys(strats).filter(name => {
    const cleanedName = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase();
    return cleanedName.includes(cleanedValue);
  });
};

// searches for inclusion of any words, use these second
const loseSearch = (value: string) => {
  const cleanedValue = value.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase().split(' ');

  return Object.keys(strats).filter(name => {
    const cleanedName = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().toLowerCase().split(' ');
    return cleanedName.some(word => cleanedValue.includes(word));
  });
};

const onSearchInput = () => {
  if (!searchValue.value || searchValue.value == '') {
    results.value = []
    return
  }

  const preciseResults = preciseSearch(searchValue.value)
  const semiPreciseResults = semiPreciseSearch(searchValue.value)
  const loseResults = loseSearch(searchValue.value)
  const allResults = [...preciseResults, ...semiPreciseResults, ...loseResults];
  const uniqueResults = [] as StratRoute[]

  allResults.forEach(result => {
    const stratRouteResult = strats[result]
    if (!uniqueResults.find(res => res.name == stratRouteResult.name)) {
      uniqueResults.push(stratRouteResult)
    }
  })

  results.value = uniqueResults;
};

const goToRoute = (name: string) => {
  useRouter().push(routeMap[name])
}

onMounted(() => {
  addEventListener('keydown', (e: KeyboardEvent) => {
    if (inputElement.value != document.activeElement || results.value.length == 0 || e.key != 'Enter') {
      return
    }

    useRouter().push(routeMap[results.value[0].name])
  })
})
</script>

<style>

</style>
