<template>
  <div class="bg-white rounded-2xl border border-surface-200/80 p-5">
    <div class="flex items-center justify-between mb-5">
      <h3 class="font-display font-bold text-surface-900 text-lg">Filtros</h3>
      <button
        v-if="hasActiveFilters"
        @click="clearFilters"
        class="text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
      >
        Limpiar
      </button>
    </div>

    <!-- Zone -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-surface-700 mb-1.5">Zona</label>
      <select
        v-model="localFilters.zone"
        @change="emitFilters"
        class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
      >
        <option value="">Todas las zonas</option>
        <option v-for="zone in zones" :key="zone" :value="zone">{{ zone }}</option>
      </select>
    </div>

    <!-- Property type -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-surface-700 mb-1.5">Tipo</label>
      <select
        v-model="localFilters.propertyType"
        @change="emitFilters"
        class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
      >
        <option value="">Todos los tipos</option>
        <option v-for="type in propertyTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </div>

    <!-- Price range -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-surface-700 mb-1.5">Rango de precio</label>
      <div class="grid grid-cols-2 gap-2">
        <input
          v-model="localFilters.minPrice"
          type="number"
          placeholder="Mín"
          @change="emitFilters"
          class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
        <input
          v-model="localFilters.maxPrice"
          type="number"
          placeholder="Máx"
          @change="emitFilters"
          class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
        />
      </div>
    </div>

    <!-- Bedrooms -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-surface-700 mb-1.5">Habitaciones (mín)</label>
      <select
        v-model="localFilters.bedrooms"
        @change="emitFilters"
        class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
      >
        <option value="">Cualquier</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
        <option value="4">4+</option>
        <option value="5">5+</option>
      </select>
    </div>

    <!-- Bathrooms -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-surface-700 mb-1.5">Baños (mín)</label>
      <select
        v-model="localFilters.bathrooms"
        @change="emitFilters"
        class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
      >
        <option value="">Cualquier</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
        <option value="4">4+</option>
      </select>
    </div>

    <!-- Status -->
    <div>
      <label class="block text-sm font-medium text-surface-700 mb-1.5">Estado</label>
      <select
        v-model="localFilters.status"
        @change="emitFilters"
        class="w-full rounded-xl border border-surface-200 bg-surface-50 px-3 py-2.5 text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
      >
        <option value="">Todos</option>
        <option value="disponible">Disponible</option>
        <option value="reservada">Reservada</option>
        <option value="vendida">Vendida</option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Filters {
  zone: string
  propertyType: string
  minPrice: string
  maxPrice: string
  bedrooms: string
  bathrooms: string
  status: string
}

const props = defineProps<{
  modelValue: Filters
}>()

const emit = defineEmits<{
  'update:modelValue': [filters: Filters]
}>()

const zones = [
  'Alta Vista',
  'Barrhaven',
  'ByWard Market',
  'Centretown',
  'Hintonburg',
  'Kanata',
  'LeBreton Flats',
  'Little Italy',
  'Manotick',
  'New Edinburgh',
  'Orléans',
  'Rockcliffe Park',
  'Sandy Hill',
  'The Glebe',
  'Westboro',
]

const propertyTypes = [
  'Apartamento',
  'Casa',
  'Condo',
  'Dúplex',
  'Loft',
  'Penthouse',
  'Townhouse',
]

const localFilters = reactive<Filters>({ ...props.modelValue })

watch(
  () => props.modelValue,
  (val) => Object.assign(localFilters, val),
  { deep: true },
)

const hasActiveFilters = computed(() =>
  Object.values(localFilters).some((v) => v !== ''),
)

function emitFilters() {
  emit('update:modelValue', { ...localFilters })
}

function clearFilters() {
  Object.keys(localFilters).forEach((k) => {
    ;(localFilters as any)[k] = ''
  })
  emitFilters()
}
</script>
