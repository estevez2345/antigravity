<template>
  <div class="relative">
    <!-- Main image -->
    <div
      class="relative h-80 sm:h-96 lg:h-[500px] cursor-pointer overflow-hidden bg-surface-200"
      @click="openLightbox(selectedIndex)"
    >
      <img
        :src="images[selectedIndex]"
        :alt="`Imagen ${selectedIndex + 1}`"
        class="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

      <!-- Image counter -->
      <div class="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/50 text-white text-sm font-medium backdrop-blur-sm">
        {{ selectedIndex + 1 }} / {{ images.length }}
      </div>

      <!-- Nav arrows -->
      <button
        v-if="images.length > 1"
        @click.stop="prevImage"
        class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-surface-700 hover:bg-white transition-colors shadow-lg"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        v-if="images.length > 1"
        @click.stop="nextImage"
        class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-surface-700 hover:bg-white transition-colors shadow-lg"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>

    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="flex gap-2 mt-3 overflow-x-auto pb-2">
      <button
        v-for="(img, idx) in images"
        :key="idx"
        @click="selectedIndex = idx"
        class="shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200"
        :class="idx === selectedIndex ? 'border-brand-500 shadow-lg shadow-brand-500/20' : 'border-transparent opacity-60 hover:opacity-100'"
      >
        <img :src="img" :alt="`Miniatura ${idx + 1}`" class="w-full h-full object-cover" loading="lazy" />
      </button>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="lightboxOpen"
          class="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          @click.self="lightboxOpen = false"
        >
          <!-- Close button -->
          <button
            @click="lightboxOpen = false"
            class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Image -->
          <img
            :src="images[lightboxIndex]"
            :alt="`Imagen ${lightboxIndex + 1}`"
            class="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
          />

          <!-- Nav -->
          <button
            v-if="images.length > 1"
            @click="lightboxIndex = (lightboxIndex - 1 + images.length) % images.length"
            class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            v-if="images.length > 1"
            @click="lightboxIndex = (lightboxIndex + 1) % images.length"
            class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <!-- Counter -->
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 text-white text-sm backdrop-blur-sm">
            {{ lightboxIndex + 1 }} / {{ images.length }}
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  images: string[]
}>()

const selectedIndex = ref(0)
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

function prevImage() {
  selectedIndex.value = (selectedIndex.value - 1 + props.images.length) % props.images.length
}

function nextImage() {
  selectedIndex.value = (selectedIndex.value + 1) % props.images.length
}

function openLightbox(idx: number) {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}

// Keyboard navigation
if (import.meta.client) {
  const handleKeydown = (e: KeyboardEvent) => {
    if (!lightboxOpen.value) return
    if (e.key === 'Escape') lightboxOpen.value = false
    if (e.key === 'ArrowLeft') lightboxIndex.value = (lightboxIndex.value - 1 + props.images.length) % props.images.length
    if (e.key === 'ArrowRight') lightboxIndex.value = (lightboxIndex.value + 1) % props.images.length
  }
  onMounted(() => window.addEventListener('keydown', handleKeydown))
  onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
}
</script>
