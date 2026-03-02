<template>
  <div class="min-h-screen bg-surface-50">
    <!-- Page header -->
    <div class="bg-white border-b border-surface-200/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="font-display text-3xl font-bold text-surface-900 mb-2">Propiedades en Venta</h1>
        <p class="text-surface-500">Explora nuestro catálogo de propiedades en Ottawa, Canadá</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
        <!-- Sidebar filters (desktop) -->
        <aside class="hidden lg:block">
          <div class="sticky top-24">
            <FilterBar v-model="filters" />
          </div>
        </aside>

        <!-- Mobile filter toggle -->
        <div class="lg:hidden mb-4">
          <button
            @click="showMobileFilters = !showMobileFilters"
            class="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-surface-200 text-sm font-medium text-surface-700"
          >
            <span class="flex items-center gap-2">
              <svg class="w-5 h-5 text-surface-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filtros
              <span v-if="activeFilterCount" class="px-1.5 py-0.5 rounded-full bg-brand-500 text-white text-xs font-bold">{{ activeFilterCount }}</span>
            </span>
            <svg class="w-5 h-5 text-surface-400 transition-transform" :class="{ 'rotate-180': showMobileFilters }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <div v-if="showMobileFilters" class="mt-3">
              <FilterBar v-model="filters" />
            </div>
          </Transition>
        </div>

        <!-- Main content -->
        <div>
          <!-- Sort + count bar -->
          <div class="flex items-center justify-between mb-6">
            <p class="text-sm text-surface-500">
              <span v-if="status === 'success'" class="font-semibold text-surface-700">{{ data?.total || 0 }}</span>
              {{ status === 'success' ? 'propiedades encontradas' : 'Cargando...' }}
            </p>
            <select
              v-model="orderBy"
              class="rounded-xl border border-surface-200 bg-white px-3 py-2 text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
            >
              <option value="recent">Más recientes</option>
              <option value="price_asc">Precio: menor a mayor</option>
              <option value="price_desc">Precio: mayor a menor</option>
            </select>
          </div>

          <!-- Loading state -->
          <div v-if="status === 'pending'" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <div v-for="i in 6" :key="i" class="rounded-2xl overflow-hidden bg-white border border-surface-200/80">
              <div class="skeleton h-56 w-full rounded-none" />
              <div class="p-5 space-y-3">
                <div class="skeleton h-5 w-3/4" />
                <div class="skeleton h-4 w-1/2" />
                <div class="skeleton h-4 w-full" />
                <div class="flex gap-4">
                  <div class="skeleton h-4 w-16" />
                  <div class="skeleton h-4 w-12" />
                  <div class="skeleton h-4 w-14" />
                </div>
              </div>
            </div>
          </div>

          <!-- No results -->
          <div v-else-if="!data?.properties?.length" class="text-center py-20">
            <div class="w-20 h-20 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-surface-300" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <h3 class="font-display font-bold text-surface-900 text-lg mb-2">Sin resultados</h3>
            <p class="text-surface-500 text-sm mb-4">No encontramos propiedades con los filtros seleccionados.</p>
            <button
              @click="clearFilters"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500 text-white text-sm font-semibold hover:bg-brand-600 transition-colors"
            >
              Limpiar filtros
            </button>
          </div>

          <!-- Property grid -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <PropertyCard
              v-for="property in data.properties"
              :key="property.id"
              :property="property"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Propiedades en Venta — Ottawa, Canadá | PropiedadesOttawa',
  description: 'Encuentra propiedades en venta en Ottawa. Filtra por zona, precio, tipo y más.',
})

const showMobileFilters = ref(false)
const orderBy = ref('recent')

const filters = ref({
  zone: '',
  propertyType: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  bathrooms: '',
  status: '',
})

const activeFilterCount = computed(() =>
  Object.values(filters.value).filter((v) => v !== '').length,
)

const queryParams = computed(() => {
  const params: Record<string, string> = { orderBy: orderBy.value }
  if (filters.value.zone) params.zone = filters.value.zone
  if (filters.value.propertyType) params.propertyType = filters.value.propertyType
  if (filters.value.minPrice) params.minPrice = filters.value.minPrice
  if (filters.value.maxPrice) params.maxPrice = filters.value.maxPrice
  if (filters.value.bedrooms) params.bedrooms = filters.value.bedrooms
  if (filters.value.bathrooms) params.bathrooms = filters.value.bathrooms
  if (filters.value.status) params.status = filters.value.status
  return params
})

const { data, status } = await useFetch('/api/properties', {
  query: queryParams,
  watch: [queryParams],
})

function clearFilters() {
  filters.value = {
    zone: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    status: '',
  }
}
</script>
