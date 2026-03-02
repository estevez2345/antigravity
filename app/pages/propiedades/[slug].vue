<template>
  <div class="bg-surface-50 min-h-screen">
    <!-- Loading -->
    <div v-if="status === 'pending'" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="skeleton h-96 w-full rounded-2xl mb-6" />
      <div class="grid lg:grid-cols-[1fr_380px] gap-8">
        <div class="space-y-4">
          <div class="skeleton h-8 w-2/3" />
          <div class="skeleton h-6 w-1/3" />
          <div class="skeleton h-40 w-full rounded-xl" />
        </div>
        <div class="skeleton h-96 w-full rounded-2xl" />
      </div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="max-w-2xl mx-auto px-4 py-20 text-center">
      <div class="w-20 h-20 rounded-2xl bg-danger/10 flex items-center justify-center mx-auto mb-4">
        <svg class="w-10 h-10 text-danger" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      </div>
      <h2 class="font-display font-bold text-2xl text-surface-900 mb-2">Propiedad no encontrada</h2>
      <p class="text-surface-500 mb-6">La propiedad que buscas no existe o ha sido removida.</p>
      <NuxtLink to="/propiedades" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Ver propiedades
      </NuxtLink>
    </div>

    <!-- Content -->
    <div v-else-if="data?.property">
      <!-- Breadcrumb -->
      <div class="bg-white border-b border-surface-200/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav class="flex items-center gap-2 text-sm text-surface-500">
            <NuxtLink to="/" class="hover:text-brand-600 transition-colors">Inicio</NuxtLink>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <NuxtLink to="/propiedades" class="hover:text-brand-600 transition-colors">Propiedades</NuxtLink>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <span class="text-surface-800 font-medium truncate max-w-[200px]">{{ property.title }}</span>
          </nav>
        </div>
      </div>

      <!-- Gallery -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <ImageGallery :images="property.imageUrls" />
      </div>

      <!-- Main content grid -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid lg:grid-cols-[1fr_380px] gap-8">
          <!-- Left column -->
          <div>
            <!-- Header -->
            <div class="mb-8">
              <div class="flex flex-wrap items-center gap-3 mb-3">
                <span
                  :class="statusBadgeClass"
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-semibold"
                >
                  <span class="w-2 h-2 rounded-full bg-white" />
                  {{ statusLabel }}
                </span>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-md bg-surface-100 text-surface-600 text-xs font-medium">
                  {{ property.propertyType }}
                </span>
              </div>
              <h1 class="font-display text-2xl sm:text-3xl font-bold text-surface-900 mb-2">
                {{ property.title }}
              </h1>
              <p class="flex items-center gap-1.5 text-surface-500">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {{ property.address }}, {{ property.zone }}, {{ property.city }}
              </p>
              <div class="mt-4">
                <span class="font-display text-3xl font-bold text-brand-600">{{ formattedPrice }}</span>
                <span class="text-surface-400 text-sm ml-1">{{ property.currency }}</span>
              </div>
            </div>

            <!-- Specs grid -->
            <div class="bg-white rounded-2xl border border-surface-200/80 p-6 mb-8">
              <h2 class="font-display font-bold text-lg text-surface-900 mb-4">Características principales</h2>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div v-if="property.builtAreaM2" class="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div class="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-surface-900">{{ property.builtAreaM2 }} m²</div>
                    <div class="text-xs text-surface-500">Construidos</div>
                  </div>
                </div>

                <div v-if="property.landAreaM2" class="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-surface-900">{{ property.landAreaM2 }} m²</div>
                    <div class="text-xs text-surface-500">Terreno</div>
                  </div>
                </div>

                <div v-if="property.bedrooms" class="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div class="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-surface-900">{{ property.bedrooms }}</div>
                    <div class="text-xs text-surface-500">Habitaciones</div>
                  </div>
                </div>

                <div v-if="property.bathrooms" class="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div class="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-surface-900">{{ property.bathrooms }}</div>
                    <div class="text-xs text-surface-500">Baños</div>
                  </div>
                </div>

                <div v-if="property.parkingSpaces" class="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div class="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.142-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-surface-900">{{ property.parkingSpaces }}</div>
                    <div class="text-xs text-surface-500">Parqueos</div>
                  </div>
                </div>

                <div v-if="property.yearBuilt" class="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div class="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-bold text-surface-900">{{ property.yearBuilt }}</div>
                    <div class="text-xs text-surface-500">Año construcción</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="bg-white rounded-2xl border border-surface-200/80 p-6 mb-8">
              <h2 class="font-display font-bold text-lg text-surface-900 mb-3">Descripción</h2>
              <p class="text-surface-600 leading-relaxed whitespace-pre-line">{{ property.description }}</p>
            </div>

            <!-- Technical details -->
            <div class="bg-white rounded-2xl border border-surface-200/80 p-6 mb-8">
              <h2 class="font-display font-bold text-lg text-surface-900 mb-4">Detalles técnicos</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
                <div class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Tipo</span>
                  <span class="text-sm font-medium text-surface-800">{{ property.propertyType }}</span>
                </div>
                <div class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Operación</span>
                  <span class="text-sm font-medium text-surface-800">Venta</span>
                </div>
                <div v-if="property.floor" class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Piso / Nivel</span>
                  <span class="text-sm font-medium text-surface-800">{{ property.floor }}</span>
                </div>
                <div v-if="property.maintenanceFee" class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Mantenimiento mensual</span>
                  <span class="text-sm font-medium text-surface-800">${{ property.maintenanceFee.toLocaleString() }} CAD</span>
                </div>
                <div class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Amueblada</span>
                  <span class="text-sm font-medium text-surface-800">{{ property.furnished ? 'Sí' : 'No' }}</span>
                </div>
                <div class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">País</span>
                  <span class="text-sm font-medium text-surface-800">{{ property.country }}</span>
                </div>
                <div class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Ciudad</span>
                  <span class="text-sm font-medium text-surface-800">{{ property.city }}</span>
                </div>
                <div class="flex justify-between py-2 border-b border-surface-100">
                  <span class="text-sm text-surface-500">Zona</span>
                  <span class="text-sm font-medium text-surface-800">{{ property.zone }}</span>
                </div>
              </div>
            </div>

            <!-- Map -->
            <div class="bg-white rounded-2xl border border-surface-200/80 p-6 mb-8">
              <h2 class="font-display font-bold text-lg text-surface-900 mb-4">Ubicación</h2>
              <div class="rounded-xl overflow-hidden border border-surface-200">
                <iframe
                  :src="`https://www.openstreetmap.org/export/embed.html?bbox=${property.longitude - 0.01},${property.latitude - 0.007},${property.longitude + 0.01},${property.latitude + 0.007}&layer=mapnik&marker=${property.latitude},${property.longitude}`"
                  class="w-full h-64 sm:h-80"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                />
              </div>
              <p class="mt-3 text-sm text-surface-500">
                📍 {{ property.address }}, {{ property.zone }}, {{ property.city }}
              </p>
            </div>
          </div>

          <!-- Right column: sticky sidebar -->
          <div class="lg:sticky lg:top-24 lg:self-start space-y-6">
            <!-- Contact form -->
            <ContactForm :property-id="property.id" />

            <!-- Quick info card -->
            <div class="bg-white rounded-2xl border border-surface-200/80 p-6">
              <h3 class="font-display font-bold text-surface-900 mb-3">Resumen rápido</h3>
              <ul class="space-y-2.5 text-sm">
                <li class="flex items-center gap-2 text-surface-600">
                  <svg class="w-4 h-4 text-brand-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ property.propertyType }} en {{ property.zone }}
                </li>
                <li v-if="property.builtAreaM2" class="flex items-center gap-2 text-surface-600">
                  <svg class="w-4 h-4 text-brand-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ property.builtAreaM2 }} m² construidos
                </li>
                <li v-if="property.bedrooms" class="flex items-center gap-2 text-surface-600">
                  <svg class="w-4 h-4 text-brand-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ property.bedrooms }} habitaciones, {{ property.bathrooms }} baños
                </li>
                <li v-if="property.parkingSpaces" class="flex items-center gap-2 text-surface-600">
                  <svg class="w-4 h-4 text-brand-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ property.parkingSpaces }} estacionamiento(s)
                </li>
                <li v-if="property.furnished" class="flex items-center gap-2 text-surface-600">
                  <svg class="w-4 h-4 text-brand-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Amueblada
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Similar properties -->
        <div v-if="data.similar?.length" class="mt-12 mb-4">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="font-display text-2xl font-bold text-surface-900">Propiedades similares</h2>
              <p class="text-surface-500 text-sm mt-1">Otras opciones que podrían interesarte</p>
            </div>
            <NuxtLink
              to="/propiedades"
              class="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              Ver todas
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PropertyCard
              v-for="similar in data.similar"
              :key="similar.id"
              :property="similar"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Property } from '~/server/data/properties'

const route = useRoute()
const slug = route.params.slug as string

const { data, status, error } = await useFetch(`/api/properties/${slug}`)

const property = computed(() => data.value?.property as Property | undefined)

const formattedPrice = computed(() => {
  if (!property.value) return ''
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: property.value.currency,
    maximumFractionDigits: 0,
  }).format(property.value.price)
})

const statusLabel = computed(() => {
  const map: Record<string, string> = {
    disponible: 'Disponible',
    reservada: 'Reservada',
    vendida: 'Vendida',
  }
  return property.value ? map[property.value.status] || property.value.status : ''
})

const statusBadgeClass = computed(() => {
  const map: Record<string, string> = {
    disponible: 'bg-accent text-white',
    reservada: 'bg-warning text-white',
    vendida: 'bg-surface-600 text-white',
  }
  return property.value ? map[property.value.status] || 'bg-surface-200 text-surface-700' : ''
})

// Dynamic SEO
useHead({
  title: property.value
    ? `${property.value.title} — $${property.value.price.toLocaleString()} ${property.value.currency}`
    : 'Cargando propiedad...',
})

useSeoMeta({
  title: property.value ? `${property.value.title} | PropiedadesOttawa` : undefined,
  description: property.value?.description?.substring(0, 160) || undefined,
  ogTitle: property.value?.title || undefined,
  ogDescription: property.value?.description?.substring(0, 160) || undefined,
  ogImage: property.value?.mainImageUrl || undefined,
})
</script>
