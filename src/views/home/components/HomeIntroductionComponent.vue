<template>
    <section class="relative py-24 md:py-32">
        <div class="absolute inset-0 bg-black/35"></div>

        <div class="relative z-10 max-w-8xl mx-auto px-6">
            <div class="text-center">
                <p class="uppercase tracking-[0.35em] text-xl md:text-sm text-white/60 mb-5">
                    El Manicomio Tattoo
                </p>

                <h1 class="font-display text-7xl leading-tight text-white mb-10 drop-shadow-lg">
                    {{ $t('home.hero.title') }}
                </h1>

                <div class="hidden max-w-3xl mx-auto space-y-6 text-white text-lg md:text-xl leading-8 drop-shadow-md">
                    <p>{{ $t('home.hero.paragraph-1') }}</p>
                    <p>{{ $t('home.hero.paragraph-2') }}</p>
                    <p>{{ $t('home.hero.paragraph-3') }}</p>
                    <p>{{ $t('home.hero.paragraph-4') }}</p>
                </div>

                <!-- CARDS
                    <div class="max-w-sm mx-auto my-10 bg-[#0d0d0d] border border-[#2a251f] rounded-none p-6 shadow-[0_0_15px_rgba(0,0,0,0.9)] relative overflow-hidden group">
                <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#8c7853] opacity-70"></div>

                <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#8c7853] opacity-70"></div>

                <div class="relative w-full h-48 mb-4 overflow-hidden border border-[#2a251f]">
                    <img src="https://unsplash.com" alt="Gothic Architecture"
                        class="w-full h-full object-cover filter grayscale contrast-125 brightness-75 transition-transform duration-700 group-hover:scale-105" />
                    <div class="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent"></div>
                </div>

                <div class="space-y-3">
                    <span class="text-xs uppercase tracking-[0.2em] text-[#8c7853] font-serif block">
                        Memento Mori
                    </span>
                    <h2 class="text-2xl font-serif text-[#e5e5e5] tracking-wide leading-tight font-bold">
                        Ecos de la Catedral
                    </h2>

                    <div class="flex items-center justify-center my-2 opacity-40">
                        <div class="h-[1px] bg-[#8c7853] w-full"></div>
                        <span class="px-2 text-[#8c7853] text-xs">◆</span>
                        <div class="h-[1px] bg-[#8c7853] w-full"></div>
                    </div>

                    <p class="text-sm font-sans text-[#a3a3a3] leading-relaxed text-justify">
                        La arquitectura neogótica se levanta como un susurro del pasado. Sus arcos apuntados y gárgolas
                        desafían el paso del tiempo bajo un cielo perpetuamente gris.
                    </p>

                    <div class="pt-4">
                        <button
                            class="w-full bg-transparent hover:bg-[#1a1714] text-[#8c7853] hover:text-[#d4af37] border border-[#4a3f31] font-serif text-sm uppercase tracking-widest py-2.5 transition-all duration-300 ease-in-out box-border">
                            Explorar las Sombras
                        </button>
                    </div>
                </div>

                <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#8c7853] opacity-70"></div>

                <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#8c7853] opacity-70"></div>
            </div>

            -->

                <div class="mt-12 grid gap-6 text-left md:grid-cols-3 max-w-6xl mx-auto hidden">
                    <RouterLink to="/tattoos"
                        class="max-w-sm mx-auto my-auto md:my-10 bg-[#0d0d0d] border border-[#2a251f] rounded-none p-6 shadow-[0_0_15px_rgba(0,0,0,0.9)] relative overflow-hidden group">
                        <!-- Adorno de esquina superior izquierda -->
                        <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#8c7853] opacity-70">
                        </div>
                        <!-- Adorno de esquina superior derecha -->
                        <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#8c7853] opacity-70">
                        </div>


                        <!-- Contenido de la tarjeta -->
                        <div class="space-y-3">
                            <!-- Título Principal -->
                            <h2
                                class="text-4xl font-display text-[#e5e5e5] tracking-wide leading-tight font-bold text-center">
                                {{ $t('home.hero.cards.card-1.title') }}
                            </h2>

                            <!-- Divisor decorativo -->
                            <div class="flex items-center justify-center my-2 opacity-40">
                                <div class="h-[1px] bg-[#8c7853] w-full"></div>
                                <span class="px-2 text-[#8c7853] text-xs">◆</span>
                                <div class="h-[1px] bg-[#8c7853] w-full"></div>
                            </div>

                            <!-- Descripción -->
                            <p class="text-white/75 font-sans leading-relaxed text-xl">
                                {{ $t('home.hero.cards.card-1.description') }}
                            </p>
                        </div>

                        <!-- Adorno de esquina inferior izquierda -->
                        <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#8c7853] opacity-70">
                        </div>
                        <!-- Adorno de esquina inferior derecha -->
                        <div
                            class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#8c7853] opacity-70">
                        </div>
                    </RouterLink>

                    <RouterLink to="/piercings"
                        class="max-w-sm mx-auto my-2 md:my-10 bg-[#0d0d0d] border border-[#2a251f] rounded-none p-6 shadow-[0_0_15px_rgba(0,0,0,0.9)] relative overflow-hidden group">
                        <!-- Adorno de esquina superior izquierda -->
                        <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#8c7853] opacity-70">
                        </div>
                        <!-- Adorno de esquina superior derecha -->
                        <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#8c7853] opacity-70">
                        </div>


                        <!-- Contenido de la tarjeta -->
                        <div class="space-y-3">
                            <!-- Título Principal -->
                            <h2
                                class="text-4xl font-display text-[#e5e5e5] tracking-wide leading-tight font-bold text-center">
                                {{ $t('home.hero.cards.card-2.title') }}
                            </h2>

                            <!-- Divisor decorativo -->
                            <div class="flex items-center justify-center my-2 opacity-40">
                                <div class="h-[1px] bg-[#8c7853] w-full"></div>
                                <span class="px-2 text-[#8c7853] text-xs">◆</span>
                                <div class="h-[1px] bg-[#8c7853] w-full"></div>
                            </div>

                            <!-- Descripción -->
                            <p class="text-white/75 font-sans leading-relaxed text-xl">
                                {{ $t('home.hero.cards.card-2.description') }}
                            </p>
                        </div>

                        <!-- Adorno de esquina inferior izquierda -->
                        <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#8c7853] opacity-70">
                        </div>
                        <!-- Adorno de esquina inferior derecha -->
                        <div
                            class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#8c7853] opacity-70">
                        </div>
                    </RouterLink>
                    <a :href="businessMapUrl"
                        class="max-w-sm mx-auto my-2 md:my-10 bg-[#0d0d0d] border border-[#2a251f] rounded-none p-6 shadow-[0_0_15px_rgba(0,0,0,0.9)] relative overflow-hidden group">
                        <!-- Adorno de esquina superior izquierda -->
                        <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#8c7853] opacity-70">
                        </div>
                        <!-- Adorno de esquina superior derecha -->
                        <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#8c7853] opacity-70">
                        </div>


                        <!-- Contenido de la tarjeta -->
                        <div class="space-y-3">
                            <!-- Título Principal -->
                            <h2
                                class="text-4xl font-display text-[#e5e5e5] tracking-wide leading-tight font-bold text-center">
                                {{ $t('home.hero.cards.card-3.title') }}
                            </h2>

                            <!-- Divisor decorativo -->
                            <div class="flex items-center justify-center my-2 opacity-40">
                                <div class="h-[1px] bg-[#8c7853] w-full"></div>
                                <span class="px-2 text-[#8c7853] text-xs">◆</span>
                                <div class="h-[1px] bg-[#8c7853] w-full"></div>
                            </div>

                            <!-- Descripción -->
                            <p class="text-white/75 font-sans leading-relaxed text-xl">
                                {{ $t('home.hero.cards.card-3.description') }}
                            </p>
                        </div>

                        <!-- Adorno de esquina inferior izquierda -->
                        <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#8c7853] opacity-70">
                        </div>
                        <!-- Adorno de esquina inferior derecha -->
                        <div
                            class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#8c7853] opacity-70">
                        </div>
                    </a>

                </div>

                <div class="mt-10 flex flex-col items-center gap-4">
                    <a :href="`https://wa.me/34674444826?text=${encodeURIComponent($t('whatsapp-message.text'))}`"
                        target="_blank" rel="noopener noreferrer"
                        class="mt-10 inline-flex items-center justify-center gap-3 border border-white/60 px-7 py-6 text-lg font-medium uppercase tracking-[0.16em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-10 sm:py-7 sm:text-xl md:px-12 md:py-8 md:text-2xl">
                        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"
                            class="size-6 shrink-0 fill-current text-[#25D366] md:size-7">
                            <path
                                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.67-.51-.174-.008-.372-.01-.57-.01-.198 0-.52.074-.793.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.002-5.45 4.437-9.884 9.888-9.884 2.64.001 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.993c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.882 11.882 0 0 0 5.711 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.412Z" />
                        </svg>
                        {{ $t('home.contact-init') }}
                    </a>

                    <a :href="businessMapUrl"
                        class="mt-10 inline-flex items-center justify-center gap-3 border border-white/60 px-7 py-6 text-lg font-medium uppercase tracking-[0.16em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-10 sm:py-7 sm:text-xl md:px-12 md:py-8 md:text-2xl">
                        <MapPin :size="24" :stroke-width="1.5"
                            class="transition-transform duration-300 group-hover:scale-110" />
                        {{ $t('home.location.section-name') }}
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { MapPin } from '@lucide/vue'
import { getPlaceMapUrl } from '@/composables/useMapLinks'

const businessMapUrl = getPlaceMapUrl('El Manicomio Tattoo & Piercing Madrid');
</script>