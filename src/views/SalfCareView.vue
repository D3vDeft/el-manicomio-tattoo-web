<template>
  <div class="bg-black/40 py-16 text-white md:py-24">
    <main class="mx-auto max-w-7xl px-5 md:px-6">
      <header class="mb-12 max-w-3xl">
        <p class="mb-4 text-sm uppercase tracking-[0.35em] text-[#c8b58c]">
          {{ $t('self-care.section-name') }}
        </p>
        <h1 class="mb-5 font-display text-4xl leading-tight md:text-6xl">
          {{ $t('self-care.page-title') }}
        </h1>
        <p class="text-lg leading-8 text-white/75 md:text-xl">
          {{ $t('self-care.page-intro') }}
        </p>
      </header>


      <div class="grid items-start gap-6 xl:grid-cols-2">
        <button type="button"
          class="group flex w-full items-center gap-4 border border-[#8c7853]/70 bg-[#171511]/95 px-4 py-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-[#c8b58c] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c] xl:hidden"
          :class="{ 'border-[#c8b58c] bg-[#201c16]': showTattoos }" @click="showTattoos = !showTattoos"
          :aria-expanded="showTattoos" aria-controls="tattoos-content">
          <span
            class="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#8c7853] text-xs font-semibold text-[#c8b58c]">
            01
          </span>

          <span class="flex-1">
            <span class="block text-sm text-[#c8b58c]">
              {{ $t('self-care.section-name') }}
            </span>
            <span class="mt-1 block text-lg font-semibold text-white">
              {{ $t('self-care.sections.tattoos') }}
            </span>
          </span>

          <span
            class="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#8c7853]/70 text-[#c8b58c]"
            aria-hidden="true">
            <ChevronDown :size="20" :stroke-width="1.8" class="transition-transform duration-300"
              :class="{ 'rotate-180': showTattoos }" aria-hidden="true" />
          </span>
        </button>
        <div id="tattoos-content" :class="showTattoos ? 'block' : 'hidden'" class="mt-4 xl:block">
          <article class="border border-white/15 bg-black/35 p-5 md:p-8">
            <header class="mb-9 border-b border-white/15 pb-6">
              <p class="mb-2 text-sm uppercase tracking-[0.25em] text-[#c8b58c]">
                {{ $t('self-care.section-name') }}
              </p>
              <h2 class="mb-3 text-3xl md:text-4xl">{{ $t('self-care.sections.tattoos') }}</h2>
              <p class="mb-2 text-[#c8b58c]">{{ $t('self-care.title') }}</p>
              <p class="leading-7 text-white/70">{{ $t('self-care.intro') }}</p>
            </header>

            <section class="mb-9" aria-labelledby="tattoo-materials-title">
              <h3 id="tattoo-materials-title" class="mb-4 text-xl">
                <span class="mr-3 text-sm text-[#c8b58c]">01</span>{{ $t('self-care.materials.title') }}
              </h3>
              <ul class="space-y-2 border-l border-[#8c7853] pl-5">
                <li v-for="item in materialItems" :key="item" class="leading-7 text-white/75">
                  {{ $t(`self-care.materials.items.${item}`) }}
                </li>
              </ul>
            </section>

            <section class="mb-9" aria-labelledby="tattoo-steps-title">
              <h3 id="tattoo-steps-title" class="mb-4 text-xl">
                <span class="mr-3 text-sm text-[#c8b58c]">02</span>{{ $t('self-care.steps.title') }}
              </h3>
              <ol class="space-y-3">
                <li v-for="(step, index) in tattooSteps" :key="step"
                  class="flex gap-4 border border-white/10 bg-white/[0.03] p-4">
                  <span
                    class="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#8c7853] text-xs text-[#c8b58c]">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <div>
                    <h4 class="mb-1 font-medium">{{ $t(`self-care.steps.items.${step}.title`) }}</h4>
                    <p class="text-sm leading-6 text-white/70">
                      {{ $t(`self-care.steps.items.${step}.text`) }}
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section class="mb-9 border border-[#8c7853]/60 bg-[#171511]/90 p-5" aria-labelledby="tattoo-routine-title">
              <h3 id="tattoo-routine-title" class="mb-4 text-xl">
                {{ $t('self-care.routine.label') }}
              </h3>
              <p class="mb-4 text-sm leading-6 text-white/65">{{ $t('self-care.routine.note') }}</p>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <span class="block text-2xl text-[#c8b58c]">3×</span>
                  <span class="text-sm text-white/65">{{ $t('self-care.routine.frequency') }}</span>
                </div>
                <div>
                  <span class="block text-2xl text-[#c8b58c]">2</span>
                  <span class="text-sm text-white/65">{{ $t('self-care.routine.duration') }}</span>
                </div>
              </div>
            </section>

            <section class="mb-9" aria-labelledby="tattoo-avoid-title">
              <h3 id="tattoo-avoid-title" class="mb-4 text-xl">
                <span class="mr-3 text-sm text-[#c8b58c]">03</span>{{ $t('self-care.avoid.title') }}
              </h3>
              <ul class="space-y-3">
                <li v-for="item in tattooAvoidItems" :key="item"
                  class="flex gap-3 border-b border-white/10 pb-3 text-sm leading-6 text-white/70 last:border-0">
                  <span aria-hidden="true" class="text-base text-[#c8b58c]">×</span>
                  <span>{{ $t(`self-care.avoid.items.${item}`) }}</span>
                </li>
              </ul>
            </section>

            <section class="border-l-2 border-[#8c7853] bg-white/[0.04] p-5" aria-labelledby="tattoo-contact-title">
              <h3 id="tattoo-contact-title" class="mb-2 text-lg">
                {{ $t('self-care.contact.title') }}
              </h3>
              <p class="mb-5 text-sm leading-6 text-white/70">{{ $t('self-care.contact.text') }}</p>
              <a href="https://wa.me/34674444826?text=Hola%2C%20quiero%20consultar%20mi%20cuidado%20y%20seguimiento."
                target="_blank" rel="noopener noreferrer"
                class="inline-flex border border-white/50 px-5 py-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {{ $t('self-care.cta') }}
              </a>
            </section>
          </article>

        </div>

        <button type="button"
          class="group flex w-full items-center gap-4 border border-[#8c7853]/70 bg-[#171511]/95 px-4 py-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-[#c8b58c] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c] xl:hidden"
          :class="{ 'border-[#c8b58c] bg-[#201c16]': showPiercings }" @click="showPiercings = !showPiercings"
          :aria-expanded="showPiercings" aria-controls="piercings-content">
          <span
            class="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#8c7853] text-xs font-semibold text-[#c8b58c]">
            02
          </span>

          <span class="flex-1">
            <span class="block text-sm text-[#c8b58c]">
              {{ $t('self-care.section-name') }}
            </span>
            <span class="mt-1 block text-lg font-semibold text-white">
              {{ $t('self-care.sections.piercings') }}
            </span>
          </span>

          <span
            class="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#8c7853]/70 text-[#c8b58c]"
            aria-hidden="true">
            <ChevronDown :size="20" :stroke-width="1.8" class="transition-transform duration-300"
              :class="{ 'rotate-180': showPiercings }" aria-hidden="true" />
          </span>
        </button>
        <div id="piercings-content" :class="showPiercings ? 'block' : 'hidden'" class="mt-4 xl:block">
          <article class="border border-white/15 bg-black/35 p-5 md:p-8">
            <header class="mb-9 border-b border-white/15 pb-6">
              <p class="mb-2 text-sm uppercase tracking-[0.25em] text-[#c8b58c]">
                {{ $t('self-care.section-name') }}
              </p>
              <h2 class="mb-3 text-3xl md:text-4xl">{{ $t('self-care.sections.piercings') }}</h2>
              <p class="mb-2 text-[#c8b58c]">{{ $t('self-care.piercing.title') }}</p>
              <p class="leading-7 text-white/70">{{ $t('self-care.piercing.intro') }}</p>
            </header>

            <section class="mb-9" aria-labelledby="piercing-materials-title">
              <h3 id="piercing-materials-title" class="mb-4 text-xl">
                <span class="mr-3 text-sm text-[#c8b58c]">01</span>
                {{ $t('self-care.piercing.materials.title') }}
              </h3>
              <ul class="space-y-2 border-l border-[#8c7853] pl-5">
                <li v-for="(item, index) in piercingMaterials" :key="item" class="leading-7 text-white/75">
                  {{ $t(`self-care.piercing.materials.items.${index}`) }}
                </li>
              </ul>
            </section>

            <section class="mb-9" aria-labelledby="piercing-steps-title">
              <h3 id="piercing-steps-title" class="mb-4 text-xl">
                <span class="mr-3 text-sm text-[#c8b58c]">02</span>
                {{ $t('self-care.piercing.steps.title') }}
              </h3>
              <ol class="space-y-3">
                <li v-for="(step, index) in piercingSteps" :key="step"
                  class="flex gap-4 border border-white/10 bg-white/[0.03] p-4">
                  <span
                    class="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#8c7853] text-xs text-[#c8b58c]">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <div>
                    <h4 class="mb-1 font-medium">
                      {{ $t(`self-care.piercing.steps.items.${step}.title`) }}
                    </h4>
                    <p class="text-sm leading-6 text-white/70">
                      {{ $t(`self-care.piercing.steps.items.${step}.text`) }}
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section class="mb-9 border border-[#8c7853]/60 bg-[#171511]/90 p-5"
              aria-labelledby="piercing-routine-title">
              <h3 id="piercing-routine-title" class="mb-4 text-xl">
                {{ $t('self-care.piercing.routine.title') }}
              </h3>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <span class="mb-1 block text-sm text-white/55">
                    {{ $t('self-care.piercing.routine.frequency-label') }}
                  </span>
                  <span class="text-[#c8b58c]">{{ $t('self-care.piercing.routine.frequency') }}</span>
                </div>
                <div>
                  <span class="mb-1 block text-sm text-white/55">
                    {{ $t('self-care.piercing.routine.duration-label') }}
                  </span>
                  <span class="text-[#c8b58c]">{{ $t('self-care.piercing.routine.duration') }}</span>
                </div>
              </div>
            </section>

            <section class="mb-9 border-l-2 border-[#8c7853] bg-white/[0.04] p-5">
              <h3 class="mb-2 text-lg">{{ $t('self-care.piercing.review.title') }}</h3>
              <p class="text-sm leading-6 text-white/70">
                {{ $t('self-care.piercing.review.text') }}
              </p>
            </section>

            <section class="mb-9 border-l-2 border-[#8c7853] bg-white/[0.04] p-5">
              <h3 class="mb-2 text-lg">{{ $t('self-care.piercing.cold.title') }}</h3>
              <p class="text-sm leading-6 text-white/70">{{ $t('self-care.piercing.cold.text') }}</p>
            </section>

            <section class="mb-9" aria-labelledby="piercing-avoid-title">
              <h3 id="piercing-avoid-title" class="mb-4 text-xl">
                <span class="mr-3 text-sm text-[#c8b58c]">03</span>
                {{ $t('self-care.piercing.avoid.title') }}
              </h3>
              <ul class="space-y-3">
                <li v-for="item in piercingAvoidItems" :key="item"
                  class="flex gap-3 border-b border-white/10 pb-3 text-sm leading-6 text-white/70 last:border-0">
                  <span aria-hidden="true" class="text-base text-[#c8b58c]">×</span>
                  <span>{{ $t(`self-care.piercing.avoid.items.${item}`) }}</span>
                </li>
              </ul>
            </section>

            <section class="border-l-2 border-[#8c7853] bg-white/[0.04] p-5">
              <h3 class="mb-2 text-lg">{{ $t('self-care.piercing.contact.title') }}</h3>
              <p class="mb-5 text-sm leading-6 text-white/70">
                {{ $t('self-care.piercing.contact.text') }}
              </p>
              <a href="https://wa.me/34674444826?text=Hola%2C%20quiero%20consultar%20mi%20piercing." target="_blank"
                rel="noopener noreferrer"
                class="inline-flex border border-white/50 px-5 py-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {{ $t('self-care.piercing.contact.cta') }}
              </a>
            </section>
          </article>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ChevronDown } from '@lucide/vue';

const materialItems = [0, 1, 2];
const tattooSteps = ['hands', 'prepare', 'cleanse', 'rinse', 'dry', 'moisturize'];
const tattooAvoidItems = ['scratching', 'water', 'sun', 'chemicals', 'exercise'];
const piercingMaterials = [0, 1, 2, 3, 4];
const piercingSteps = ['soften', 'remove', 'cleanse', 'rinse', 'dry', 'saline'];
const piercingAvoidItems = ['towels', 'trauma', 'clothing', 'exercise'];
const showTattoos = ref(false)
const showPiercings = ref(false)
</script>
