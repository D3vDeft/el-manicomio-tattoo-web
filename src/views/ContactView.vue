<template>
    <div class="contact-page bg-black/40 py-16 text-white sm:py-20 md:py-28">
        <section class="mx-auto max-w-6xl px-6">
            <p class="mb-4 text-sm uppercase tracking-[0.35em] text-white/60">{{ $t('contact.section-name') }}</p>
            <h1 class="mb-6 font-display text-5xl text-white md:text-6xl">{{ $t('contact.title') }}</h1>
            <p class="mb-12 max-w-4xl text-lg leading-8 text-white/80 md:text-xl">{{ $t('contact.intro') }}</p>

            <div class="mb-16 grid gap-10 lg:grid-cols-2 lg:gap-12">
                <div class="space-y-10">
                    <section>
                        <h2 class="mb-4 text-3xl text-white md:text-4xl">{{ $t('contact.location-heading') }}</h2>
                        <p class="mb-5 leading-7 text-white/75">{{ $t('contact.location-text') }}</p>
                        <a
                            href="https://www.google.com/maps/dir/?api=1&destination=Calle+de+Gaztambide+26%2C+28015+Madrid&travelmode=walking"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-xl font-semibold text-white underline decoration-[#8c7853] underline-offset-4 transition-colors hover:text-[#c8b58c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c]"
                        >
                            {{ $t('contact.location-address') }}
                        </a>
                    </section>

                    <section>
                        <h3 class="mb-2 text-2xl text-white">{{ $t('contact.metro-heading') }}</h3>
                        <p class="mb-4 text-sm leading-6 text-white/60">{{ $t('contact.metro-note') }}</p>
                        <div class="grid gap-4">
                            <a
                                v-for="station in nearbyMetroStations"
                                :key="station.name"
                                :href="station.href"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="contact-card contact-card--link block p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c]"
                            >
                                <div class="relative z-10 flex items-center justify-between gap-4">
                                    <h4 class="text-xl font-semibold text-[#e5e5e5]">{{ station.name }}</h4>
                                    <span class="shrink-0 text-sm text-white/70">
                                        {{ $t('contact.metro-distance', { distance: station.distance }) }}
                                    </span>
                                </div>
                            </a>
                        </div>
                    </section>
                </div>

                <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Calle+de+Gaztambide+26%2C+28015+Madrid&travelmode=walking"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="contact-map focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c]"
                    :aria-label="$t('contact.map-title')"
                >
                    <iframe
                        src="https://www.google.com/maps?q=Calle%20de%20Gaztambide%2026%2C%20Madrid&output=embed"
                        :title="$t('contact.map-title')"
                        class="h-full min-h-80 w-full border-0 pointer-events-none"
                        loading="lazy"
                        referrerpolicy="strict-origin-when-cross-origin"
                    ></iframe>
                </a>
            </div>

            <section class="mb-16">
                <h2 class="mb-8 text-3xl text-white md:text-4xl">{{ $t('contact.hours-heading') }}</h2>
                <div class="grid gap-6 sm:grid-cols-2">
                    <div class="contact-card p-6">
                        <div class="relative z-10">
                            <h3 class="mb-3 text-2xl font-semibold text-[#e5e5e5]">{{ $t('contact.hours-monday-label') }}</h3>
                            <p class="text-lg leading-7 text-white/75">{{ $t('contact.hours-monday') }}</p>
                        </div>
                    </div>
                    <div class="contact-card p-6">
                        <div class="relative z-10">
                            <h3 class="mb-3 text-2xl font-semibold text-[#e5e5e5]">{{ $t('contact.hours-week-label') }}</h3>
                            <p class="text-lg leading-7 text-white/75">{{ $t('contact.hours-week') }}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="mb-16">
                <h2 class="mb-8 text-3xl text-white md:text-4xl">{{ $t('contact.methods-heading') }}</h2>
                <div class="grid gap-6 md:grid-cols-3">
                    <a
                        :href="`https://wa.me/34674444826?text=${encodeURIComponent($t('whatsapp-message.text'))}`"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="contact-card contact-card--link block p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c]"
                    >
                        <div class="relative z-10 space-y-3">
                            <h3 class="text-2xl font-semibold text-[#e5e5e5]">{{ $t('contact.method-whatsapp') }}</h3>
                            <div class="flex items-center justify-center opacity-40" aria-hidden="true">
                                <div class="h-px w-full bg-[#8c7853]"></div>
                                <span class="px-2 text-xs text-[#8c7853]">◆</span>
                                <div class="h-px w-full bg-[#8c7853]"></div>
                            </div>
                            <p class="text-lg leading-relaxed text-white/75">{{ $t('contact.method-whatsapp-text') }}</p>
                        </div>
                    </a>

                    <a
                        href="tel:+34674444826"
                        class="contact-card contact-card--link block p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c]"
                    >
                        <div class="relative z-10 space-y-3">
                            <h3 class="text-2xl font-semibold text-[#e5e5e5]">{{ $t('contact.method-phone') }}</h3>
                            <div class="flex items-center justify-center opacity-40" aria-hidden="true">
                                <div class="h-px w-full bg-[#8c7853]"></div>
                                <span class="px-2 text-xs text-[#8c7853]">◆</span>
                                <div class="h-px w-full bg-[#8c7853]"></div>
                            </div>
                            <p class="text-lg leading-relaxed text-white/75">{{ $t('contact.method-phone-text') }}</p>
                        </div>
                    </a>

                    <a
                        href="https://www.instagram.com/elmanicomiotattoo/"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="contact-card contact-card--link block p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8b58c]"
                    >
                        <div class="relative z-10 space-y-3">
                            <h3 class="text-2xl font-semibold text-[#e5e5e5]">{{ $t('contact.method-instagram') }}</h3>
                            <div class="flex items-center justify-center opacity-40" aria-hidden="true">
                                <div class="h-px w-full bg-[#8c7853]"></div>
                                <span class="px-2 text-xs text-[#8c7853]">◆</span>
                                <div class="h-px w-full bg-[#8c7853]"></div>
                            </div>
                            <p class="text-lg leading-relaxed text-white/75">{{ $t('contact.method-instagram-text') }}</p>
                        </div>
                    </a>
                </div>
            </section>

            <div class="text-center">
                <a
                    :href="`https://wa.me/34674444826?text=${encodeURIComponent($t('whatsapp-message.text'))}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mb-10 inline-flex border border-white/50 px-7 py-3 text-base uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                    {{ $t('contact.cta') }}
                </a>
                <p class="mx-auto max-w-3xl text-lg leading-8 text-white/70">{{ $t('contact.closing') }}</p>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const nearbyMetroStations = [
    {
        name: 'Argüelles',
        distance: '425 m',
        href: 'https://www.google.com/maps/dir/?api=1&origin=Calle+de+Gaztambide+26+Madrid&destination=Metro+Arguelles+Madrid&travelmode=walking',
    },
    {
        name: 'Moncloa',
        distance: '450 m',
        href: 'https://www.google.com/maps/dir/?api=1&origin=Calle+de+Gaztambide+26+Madrid&destination=Metro+Moncloa+Madrid&travelmode=walking',
    },
    {
        name: 'Islas Filipinas',
        distance: '700 m',
        href: 'https://www.google.com/maps/dir/?api=1&origin=Calle+de+Gaztambide+26+Madrid&destination=Metro+Islas+Filipinas+Madrid&travelmode=walking',
    },
];
</script>

<style scoped>
.contact-card {
    position: relative;
    overflow: hidden;
    border: 1px solid #2a251f;
    background: #0d0d0d;
    box-shadow: 0 0 15px rgb(0 0 0 / 90%);
}

.contact-card::before {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(#8c7853, #8c7853) top left / 16px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) top left / 2px 16px no-repeat,
        linear-gradient(#8c7853, #8c7853) top right / 16px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) top right / 2px 16px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom left / 16px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom left / 2px 16px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom right / 16px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom right / 2px 16px no-repeat;
    content: '';
    opacity: 0.7;
    pointer-events: none;
}

.contact-card--link {
    display: block;
}

.contact-card--link::before {
    border: 1px solid #2a251f;
    background: none;
    opacity: 0;
    transition: opacity 200ms ease;
}

.contact-card--link::after {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(#8c7853, #8c7853) top left / 10px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) top left / 2px 10px no-repeat,
        linear-gradient(#8c7853, #8c7853) top right / 10px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) top right / 2px 10px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom left / 10px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom left / 2px 10px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom right / 10px 2px no-repeat,
        linear-gradient(#8c7853, #8c7853) bottom right / 2px 10px no-repeat;
    content: '';
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms ease;
}

.contact-card--link:hover::before,
.contact-card--link:hover::after,
.contact-card--link:focus-visible::before,
.contact-card--link:focus-visible::after {
    opacity: 1;
}

.contact-map {
    display: block;
    min-height: 20rem;
    overflow: hidden;
    border: 1px solid #2a251f;
    background: #0d0d0d;
    box-shadow: 0 0 15px rgb(0 0 0 / 90%);
}

@media (prefers-reduced-motion: reduce) {
    .contact-card--link::before,
    .contact-card--link::after {
        transition: none;
    }
}
</style>
