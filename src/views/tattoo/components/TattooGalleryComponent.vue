<template>
  <section
    class="gallery-wall relative py-16 sm:py-20 md:py-28"
    aria-labelledby="tattoo-gallery-title"
  >
    <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
      <p
        class="mb-3 text-xs uppercase tracking-[0.3em] text-[#c8b58c] sm:text-sm sm:tracking-[0.35em]"
      >
        {{ $t('home.portfolio.section-name') }}
      </p>
      <h2
        id="tattoo-gallery-title"
        class="font-display text-5xl text-white sm:text-6xl md:text-7xl"
      >
        {{ $t('tattoos.gallery.title') }}
      </h2>
      <p class="mt-4 max-w-xl text-base leading-7 text-white/75 sm:text-lg md:text-xl">
        {{ $t('tattoos.gallery.description') }}
      </p>

      <div
        v-if="media.length"
        class="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4"
      >
        <button
          v-for="(item, index) in media"
          :key="item.src"
          type="button"
          class="gallery-item group relative block aspect-[4/5] w-full overflow-hidden rounded-md bg-white/5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b58c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171310]"
          :aria-label="$t('tattoos.gallery.open-media', { number: index + 1 })"
          @click="openImage(index)"
        >
          <img
            v-if="item.type === 'image'"
            :src="item.src"
            :alt="item.alt || $t('tattoos.gallery.image-alt')"
            class="gallery-image"
            loading="lazy"
          />
          <video
            v-else
            :src="item.src"
            :aria-label="item.alt || $t('tattoos.gallery.video-alt')"
            class="gallery-image"
            muted
            playsinline
            preload="metadata"
          />
          <span
            v-if="item.type === 'video'"
            class="pointer-events-none absolute bottom-4 right-4 z-10 flex items-center justify-center rounded-full bg-black/65 p-3 text-white shadow-lg"
            aria-hidden="true"
          >
            <Play :size="20" :stroke-width="1.5" />
          </span>
        </button>
      </div>
      <p v-else class="py-16 text-center text-white/70">
        {{ $t('tattoos.gallery.empty') }}
      </p>
    </div>

    <Teleport to="body">
      <div
        v-if="selectedIndex !== null && selectedImage"
        class="fixed inset-0 z-9999 flex items-center justify-center bg-black/95 p-5 md:p-14"
        :class="{ 'viewer--closing': isClosing }"
        role="dialog"
        aria-modal="true"
        :aria-label="$t('tattoos.gallery.viewer-label')"
        @click.self="closeImage"
      >
        <button
          type="button"
          class="viewer-button absolute right-5 top-5 z-10 text-3xl"
          :aria-label="$t('tattoos.gallery.close')"
          @click="closeWithAnimation"
        >
          &times;
        </button>
        <button
          type="button"
          class="viewer-button absolute left-3 top-1/2 z-10 -translate-y-1/2 md:left-6"
          :aria-label="$t('tattoos.gallery.previous')"
          @click="navigate(-1)"
        >
          &#10094;
        </button>
        <div
          class="viewer-media"
          :class="{ 'viewer-media--image': selectedImage.type === 'image' }"
          :style="selectedImage.type === 'image' ? imageStyle : undefined"
          @touchstart.passive="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
          @touchcancel="handleTouchCancel"
        >
          <Transition :name="transitionName" mode="out-in">
            <img
              v-if="selectedImage.type === 'image'"
              :key="selectedImage.src"
              :src="selectedImage.src"
              :alt="selectedImage.alt || $t('tattoos.gallery.image-alt')"
              class="viewer-media-content"
            />
            <video
              v-else
              :key="selectedImage.src"
              class="viewer-media-content"
              controls
              muted
              playsinline
              preload="metadata"
              :aria-label="selectedImage.alt || $t('tattoos.gallery.video-alt')"
            >
              <source :src="selectedImage.src" type="video/quicktime" />
            </video>
          </Transition>
        </div>
        <button
          type="button"
          class="viewer-button absolute right-3 top-1/2 z-10 -translate-y-1/2 md:right-6"
          :aria-label="$t('tattoos.gallery.next')"
          @click="navigate(1)"
        >
          &#10095;
        </button>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { Play } from '@lucide/vue';
import { tattooMedia } from '@/services/tattooMedia';
import { useSwipeNavigation } from '@/composables/useSwipeNavigation';

const media = tattooMedia;
const selectedIndex = ref<number | null>(null);
const selectedImage = computed(() =>
  selectedIndex.value === null ? null : (media[selectedIndex.value] ?? null),
);

let previousOverflow = '';

const openImage = (index: number) => {
  selectedIndex.value = index;
};

const finishClose = () => {
  selectedIndex.value = null;
};

const closeImage = () => closeWithAnimation();

const changeImage = (direction: -1 | 1) => {
  if (selectedIndex.value === null || media.length === 0) return;

  selectedIndex.value = (selectedIndex.value + direction + media.length) % media.length;
};

const {
  transitionName,
  imageStyle,
  isClosing,
  navigate,
  closeWithAnimation,
  handleTouchStart,
  handleTouchMove,
  handleTouchEnd,
  handleTouchCancel,
  resetTransform,
} = useSwipeNavigation(changeImage, finishClose);

const handleKeydown = (event: KeyboardEvent) => {
  if (selectedIndex.value === null) return;

  if (event.key === 'Escape') closeImage();
  if (event.key === 'ArrowLeft') navigate(-1);
  if (event.key === 'ArrowRight') navigate(1);
};

watch(selectedIndex, (newValue, oldValue) => {
  if (oldValue === null && newValue !== null) {
    resetTransform();
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  } else if (oldValue !== null && newValue === null) {
    document.body.style.overflow = previousOverflow;
  }
});

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = previousOverflow;
});
</script>

<style scoped>
.gallery-wall {
  isolation: isolate;
  background:
    radial-gradient(ellipse at 50% 0%, rgb(118 83 49 / 18%), transparent 58%),
    linear-gradient(115deg, #171310 0%, #211a15 48%, #15120f 100%);
}

.gallery-wall::before,
.gallery-wall::after {
  position: absolute;
  right: 0;
  left: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgb(190 158 104 / 45%), transparent);
  content: '';
}

.gallery-wall::before {
  top: 0;
}

.gallery-wall::after {
  bottom: 0;
}

.gallery-item {
  transition: box-shadow 250ms ease;
}

.gallery-item:hover {
  box-shadow: 0 12px 28px rgb(0 0 0 / 35%);
}

.gallery-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 350ms ease;
}

.gallery-item:hover .gallery-image {
  transform: scale(1.035);
}

.viewer-media {
  display: flex;
  max-width: 90vw;
  max-height: 85vh;
  align-items: center;
  justify-content: center;
  transform-origin: center;
  will-change: transform, opacity;
}

.viewer-media--image {
  touch-action: none;
}

.viewer--closing {
  background-color: transparent;
  transition: background-color 280ms ease;
}

.viewer-media-content {
  display: block;
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  will-change: transform, opacity;
  pointer-events: none;
}

.viewer-slide-next-enter-active,
.viewer-slide-next-leave-active,
.viewer-slide-previous-enter-active,
.viewer-slide-previous-leave-active {
  transition:
    opacity 240ms ease,
    transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.viewer-slide-next-enter-from {
  opacity: 0;
  transform: translateX(48px) scale(0.97);
}

.viewer-slide-next-leave-to {
  opacity: 0;
  transform: translateX(-48px) scale(0.97);
}

.viewer-slide-previous-enter-from {
  opacity: 0;
  transform: translateX(-48px) scale(0.97);
}

.viewer-slide-previous-leave-to {
  opacity: 0;
  transform: translateX(48px) scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .viewer-slide-next-enter-active,
  .viewer-slide-next-leave-active,
  .viewer-slide-previous-enter-active,
  .viewer-slide-previous-leave-active {
    transition-duration: 1ms;
  }
}

.viewer-button {
  border: 1px solid rgb(255 255 255 / 35%);
  background: rgb(0 0 0 / 45%);
  padding: 0.75rem;
  color: white;
  line-height: 1;
}

.viewer-button:focus-visible {
  outline: 2px solid white;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .gallery-item,
  .gallery-image {
    transition: none;
  }
}
</style>
