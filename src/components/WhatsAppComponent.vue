<template>
    <div class="whatsapp-float">
        <a :href="`https://wa.me/34674444826?text=${encodeURIComponent($t('whatsapp-message.text'))}`" target="_blank"
            rel="noopener noreferrer" aria-label="Contactar por WhatsApp para agendar una cita"
            title="Agendar una cita por WhatsApp" class="group flex items-center justify-center w-14 h-14
                   text-white bg-green-500 rounded-full
                   shadow-xl shadow-black/40
                   hover:bg-green-400 hover:scale-110 hover:shadow-green-500/30
                   active:scale-95
                   focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300/50
                   transition-all duration-300 ease-out">
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="" aria-hidden="true"
                class="size-8 object-contain" />
        </a>
    </div>
</template>


<style scoped>
.whatsapp-float {
    position: fixed;
    right: calc(env(safe-area-inset-right, 0px) + 1.5rem);
    bottom: calc(env(safe-area-inset-bottom, 0px) + 1.5rem);
    z-index: 60;
}

@media (min-width: 768px) {
    .whatsapp-float {
        display: none;
    }
}
</style>
