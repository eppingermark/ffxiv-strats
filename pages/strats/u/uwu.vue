<template>
  <NuxtLayout name="strat-page">
    <template #header>
      <div class="w-full h-48 relative">
        <img src="assets/headers/uwu.webp" class="w-full h-full object-cover" />

        <div class="w-full h-full absolute top-0 z-10 header-gradient" />
      </div>
    </template>

    <div ref="body" class="px-16 md:px-24 lg:px-48 pt-16 flex flex-col gap-8 ltr">
      <div class="flex flex-col gap-8 md:flex-row justify-between items-center">
        <strat-name name="The Weapon's Refrain (Ultimate)" short="UWU" />

        <strat-select v-model="selectedStrat" :available-strats="['naur']" />
      </div>

      <hr class="border-zinc-900" />

      <copyable-title id="prepull">Pre Pull</copyable-title>

      <strat-category name="Party Composition Requirement">
        <p>
          Due to the limit breaks needed in the intermission of the fight the
          following roles are <b>required</b>.
        </p>

        <ul class="list-disc pl-8">
          <li>Tank</li>
          <li>Healer</li>
          <li>Melee</li>
          <li>Caster</li>
        </ul>
      </strat-category>

      <strat-category name="Gear">
        <p>
          Even with an item level sync of 375, gear with at least item level 500
          is required to maximize substats. Additionally the vitality from food
          is required to pass raidwide damage.
        </p>
      </strat-category>

      <strat-category name="Waymarks">
        <p>
          Note: This requires waymark storage. If you do not have waymark
          storage or do not know what this is ask someone else to bring
          waymarks.
        </p>

        <copyable-code>
          {"Name":"UWU","MapID":539,
          "A":{"X":100.0,"Y":0.0,"Z":93.3,
          "ID":0,"Active":true},
          "B":{"X":106.7,"Y":0.0,"Z":100.0,
          "ID":1,"Active":true},
          "C":{"X":100.0,"Y":0.0,"Z":106.7,
          "ID":2,"Active":true},
          "D":{"X":93.3,"Y":0.0,"Z":100.0,
          "ID":3,"Active":true},
          "One":{"X":107.3,"Y":0.0,"Z":107.3,
          "ID":4,"Active":true},
          "Two":{"X":100.0,"Y":0.0,"Z":81.0,
          "ID":5,"Active":true},
          "Three":{"X":100.0,"Y":0.0,"Z":100.0,
          "ID":6,"Active":true},
          "Four":{"X":87.0,"Y":0.0,"Z":87.0,
          "ID":7,"Active":true}}
        </copyable-code>
      </strat-category>

      <strat-category name="Roles">
        <p>
          The caster(s)/ranged(s) should set their eruption bait spots (SW or
          SE). This is normally done with a simple callout in chat. Example:
          "SW" or "SE"
        </p>

        <p>
          The melee(s) should set their cleanses (1st or 2nd). This too is
          normally done with a simple callout in chat. Example: "first",
          "second" or "1st"
        </p>

        <p>
          If you are in PF, its expected that the party has Auto Marker for Titan.
          This is a tool which technically considered a "cheat", though no one has been banned for it yet.
          As such it is often called "AM", "Allagan Melon", "Afflatus Misery", jokingly "Alphinaud's Mom" or simply just "it".
          Coordinate who of you turns AM on. If you cannot/will not install AM look out for PFs that "have it".
          If you have it installed, consider joining parties that "need it".
        </p>
      </strat-category>

      <strat-category name="General Fight Information">
        <p>
          This fight is split into two larger phases. The primals and Ultima.
          The point of the primals phases are to solve mechanics in specific
          ways to "Awaken" them. Each time mechanics get solved the "intended"
          way the boss gets one stack of "Aetherically Charged". 4 stacks of
          Aetherically Charged grant the boss "Awakened" and make their existing
          attacks stronger. Once a primal with the Awakened buff dies, it will
          release a pillar of light (also referred to as "candy" or "cookie" by
          PF). Stepping over the pillar will grant the player "Beyond Limits",
          which completely fills the parties limit break gauge when that player
          uses an LB3. This is needed for the intermission phase and as such
          prog parties for phases after the intermission should wipe when a
          primal fails to be awoken as to not waste time.
        </p>
      </strat-category>

      <hr class="border-zinc-900" />
      <copyable-title id="garuda" ref="garuda">Garuda</copyable-title>

      <strat-category name="Awaken">
        <p>
          Garuda's fight revolves around the management of a debuff called
          "Thermal Low". Two of Garuda's attacks grant this debuff. You also get
          opportunities to cleanse this debuff. On its own this debuff does not
          do anything. Cleansing it however deals raidwide damage scaling with
          the amount of Thermal Low stacks you have. Cleansing one stack deals
          minimal damage. Cleansing two stacks together deals heavy damage and
          grants the boss a stack of Aetherically Charged. Cleansing three
          stacks together instantly wipes the entire party.
        </p>

        <p>
          You will have to figure out when and how to collect and to cleanse
          this debuff to grant enough stacks of Aetherically Charged to Garuda.
          Additionally you will have to take at least 4 stacks on 4 different
          party members beyond this phase as they will be needed for Ultima.
          Dying with the debuff does not cleanse it, as such it is okay to die
          while having the debuff.
        </p>
      </strat-category>

      <strat-attacks :data="garudaAttacks" />

      <strat-category ref="garuda-fight" name="Fight">
        <div class="border border-red-800 bg-zinc-900 rounded-md p-4 md:hidden">
          <h1 class="text-xl font-bold mb-4">Tiny Resolution</h1>

          <p>For the best experience we recommend using the fight simulator with a tablet sized screen or above. We cannot gurantee everything will be visible well on smaller screens.</p>
        </div>

        <strat-fight v-if="selectedStrat.value == 'naur'" ref="fight-simulator-garuda" />

        <div v-else class="border border-red-800 bg-zinc-900 rounded-md p-4">
          <h1 class="text-xl font-bold mb-4">No Strat Selected</h1>

          <p>You must select a strat at the top of the page to use the fight simulator.</p>
        </div>
      </strat-category>

      <hr class="border-zinc-900" />
      <copyable-title id="ifrit" ref="ifrit">Ifrit</copyable-title>

      <strat-category name="Awaken">
        <p>
          After the first couple of attacks Ifrit will spawn it's iconic nails.
          These work around the same as in their easier fights.
          The nails will spawn in a pattern of 2 far, 2 near but rotated towards a random direction.
          For this mechanic the direction of the near nails is the new north, relative north.
          A couple seconds after the nails spawn the furthest players from Ifrit will be marked for erruptions.
          The erruptions need to be baited in a way where every nail gets hit at least twice.
          This causes the nails to be more difficult to destroy, do more damage once they are destroyed and will grant the boss a stack of Aetherically Charged.
          Once all the nails are destroyed Ifrit should awaken.
        </p>
      </strat-category>

      <strat-category name="Skipfrit">
        <p>
          Ifrit has by far the least health of the primals with a very early awaken.
          This allows for a very simple strat to skip a good chunk of the fight.
          You will need to hold off on using pots for Garuda and hold your 2 minute which you gain at the end of Garuda.
          This should cause Ifrit to die after awakening and right before the first set of dashes.
        </p>
      </strat-category>

      <strat-attacks :data="garudaAttacks" />
    </div>

    <template #progress>
      <strat-progress :data="uwuProgressData" :completed="completed" @skip="onSkip" />
    </template>
  </NuxtLayout>
</template>

<script lang="ts" setup>
import type FightSimulator from '~/fight_simulator/main';
import { garudaAttacks, garudaFight, uwuProgressData, UwuMarkers as UwuWaymarks } from '~/stratFiles/u/uwu/uwu';

const selectedStrat = ref({ name: 'Select a strat', image: '', value: undefined })

const completed = ref([] as string[]);
let guideElement: HTMLDivElement | undefined = undefined;
const bodyElement = useTemplateRef("body")
const garudaElement = useTemplateRef("garuda");
const garudaFightElement = useTemplateRef("garuda-fight");
const ifritElement = useTemplateRef("ifrit")

const refreshScroll = () => {
  if (!guideElement) return;

  const scroll = guideElement.scrollTop || 0;
  const garudaElementPosition = garudaElement.value?.$el.offsetTop || 0;
  const ifritElementPosition = ifritElement.value?.$el.offsetTop || 0;
  const viewportHeight = window.innerHeight;

  if (scroll >= garudaElementPosition - viewportHeight / 2) {
    if (!completed.value.includes("garuda")) {
      completed.value.push("garuda");
    }
  } else {
    completed.value = completed.value.filter((x) => x !== "garuda");
  }

  if (scroll >= ifritElementPosition - viewportHeight / 2) {
    if (!completed.value.includes("ifrit")) {
      completed.value.push("ifrit");
    }
  } else {
    completed.value = completed.value.filter((x) => x !== "ifrit");
  }
};

onMounted(() => {
  guideElement = document.querySelector('#guideElement') as HTMLDivElement || undefined
  if (guideElement) {
    guideElement.addEventListener("scroll", () => {
      refreshScroll();
    });

    refreshScroll();
  }
});

const onSkip = (id: string) => {
  switch (id) {
    case 'start':
      bodyElement.value?.parentElement?.scroll(0, 0)
      break
    case 'garuda':
      garudaElement.value?.$el.scrollIntoView()
      break;
    case 'garuda-fight':
      garudaFightElement.value?.$el.scrollIntoView()
      break;
    case 'ifrit':
      ifritElement.value?.$el.scrollIntoView()
  }
}

const garudaFightSimulator = useTemplateRef('fight-simulator-garuda')

const setupFightSims = () => {
  garudaFightSimulator.value?.setup((sim: FightSimulator) => {
    sim.setBaseplateImage('/assets/arenas/garuda.jpg')
    sim.setBaseplateClasses([
      'h-full',
      'aspect-square',
      'rounded-full',
      'overflow-hidden',
      'relative',
      'border-2',
      'border-green-700',
      'grayscale'
    ])

    UwuWaymarks(sim)
    garudaFight(sim)
  })
}

watch(
  selectedStrat,
  () => setTimeout(setupFightSims, 1000)
)

definePageMeta({
  realName: 'The Weapon\'s Refrain (Ultimate)',
  abbreviation: 'UWU',
  stratAlias: ['The Weapon\'s Refrain (Ultimate)', 'Ultima Weapon Ultimate', 'uwu']
})
</script>

<style>
.header-gradient {
  background: rgb(9, 9, 11);
  background: linear-gradient(
    90deg,
    rgba(9, 9, 11, 1) 0%,
    rgba(9, 9, 11, 0) 25%,
    rgba(9, 9, 11, 0) 75%,
    rgba(9, 9, 11, 1) 100%
  );
}

.rtl {
  direction: rtl;
}

.ltr {
  direction: ltr;
}

.grayscale {
  filter: saturate(50%) brightness(40%);
}
</style>
