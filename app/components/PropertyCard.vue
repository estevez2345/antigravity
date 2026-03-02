<template>
  <NuxtLink
    :to="`/propiedades/${property.slug}`"
    class="group block bg-white rounded-2xl overflow-hidden border border-surface-200/80 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/8 transition-all duration-300 hover:-translate-y-1"
  >
    <!-- Image -->
    <div class="relative h-56 overflow-hidden">
      <img
        :src="property.mainImageUrl"
        :alt="property.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <!-- Status badge -->
      <div class="absolute top-3 left-3">
        <span
          :class="statusBadgeClass"
          class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm"
        >
          <span class="w-1.5 h-1.5 rounded-full" :class="statusDotClass" />
          {{ statusLabel }}
        </span>
      </div>
      <!-- Featured badge -->
      <div v-if="property.featured" class="absolute top-3 right-3">
        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-warning/90 text-white text-xs font-semibold backdrop-blur-sm">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          Destacada
        </span>
      </div>
      <!-- Price overlay -->
      <div class="absolute bottom-3 right-3">
        <span class="px-3 py-1.5 rounded-lg bg-surface-900/80 text-white font-bold text-lg backdrop-blur-sm">
          {{ formattedPrice }}
        </span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-5">
      <h3 class="font-display font-bold text-surface-900 mb-1 group-hover:text-brand-600 transition-colors line-clamp-1">
        {{ property.title }}
      </h3>
      <p class="flex items-center gap-1 text-sm text-surface-500 mb-3">
        <svg class="w-3.5 h-3.5 text-surface-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {{ property.zone }}, {{ property.city }}
      </p>

      <!-- Specs -->
      <div class="flex items-center gap-4 text-sm text-surface-600">
        <span v-if="property.builtAreaM2" class="flex items-center gap-1">
          <svg class="w-4 h-4 text-surface-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
          </svg>
          {{ property.builtAreaM2 }}m²
        </span>
        <span v-if="property.bedrooms" class="flex items-center gap-1">
          <svg class="w-4 h-4 text-surface-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
          {{ property.bedrooms }}
        </span>
        <span v-if="property.bathrooms" class="flex items-center gap-1">
          <svg class="w-4 h-4 text-surface-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ property.bathrooms }} baños
        </span>
        <span v-if="property.parkingSpaces" class="flex items-center gap-1">
          <svg class="w-4 h-4 text-surface-400" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.142-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
          </svg>
          {{ property.parkingSpaces }}
        </span>
      </div>

      <!-- Property type tag -->
      <div class="mt-3 pt-3 border-t border-surface-100">
        <span class="inline-flex items-center px-2 py-0.5 rounded-md bg-surface-100 text-surface-600 text-xs font-medium">
          {{ property.propertyType }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Property } from '~/server/data/properties'

const props = defineProps<{
  property: Property
}>()

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: props.property.currency,
    maximumFractionDigits: 0,
  }).format(props.property.price)
})

const statusLabel = computed(() => {
  const map: Record<string, string> = {
    disponible: 'Disponible',
    reservada: 'Reservada',
    vendida: 'Vendida',
  }
  return map[props.property.status] || props.property.status
})

const statusBadgeClass = computed(() => {
  const map: Record<string, string> = {
    disponible: 'bg-accent/90 text-white',
    reservada: 'bg-warning/90 text-white',
    vendida: 'bg-surface-600/90 text-white',
  }
  return map[props.property.status] || 'bg-surface-200 text-surface-700'
})

const statusDotClass = computed(() => {
  const map: Record<string, string> = {
    disponible: 'bg-white',
    reservada: 'bg-white',
    vendida: 'bg-white',
  }
  return map[props.property.status] || 'bg-surface-400'
})
</script>
