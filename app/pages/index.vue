<template>
  <div class="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden bg-gradient-to-br from-surface-900 via-brand-950 to-surface-900">
    <!-- Animated background blobs -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-600/10 blur-3xl animate-pulse" />
      <div class="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-400/10 blur-3xl animate-pulse" style="animation-delay: 0.5s" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-3xl" />
    </div>

    <!-- Grid pattern overlay -->
    <div class="absolute inset-0 opacity-[0.03]"
      style="background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px); background-size: 60px 60px;"
    />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <!-- Badge -->
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium mb-8 backdrop-blur-sm">
        <span class="w-2 h-2 rounded-full bg-accent animate-pulse" />
        Ottawa, Canadá — Propiedades en venta
      </div>

      <!-- Hero heading -->
      <h1 class="font-display font-extrabold text-4xl sm:text-5xl lg:text-7xl text-white leading-tight mb-6 tracking-tight">
        Encuentra tu
        <span class="relative">
          <span class="bg-gradient-to-r from-brand-400 via-brand-300 to-brand-500 bg-clip-text text-transparent">propiedad ideal</span>
          <svg class="absolute -bottom-2 left-0 w-full h-3 text-brand-500/30" viewBox="0 0 200 8" preserveAspectRatio="none">
            <path d="M0 7 Q50 0 100 4 Q150 8 200 1" fill="none" stroke="currentColor" stroke-width="2"/>
          </svg>
        </span>
        <br />en Ottawa
      </h1>

      <p class="text-lg sm:text-xl text-surface-300 max-w-2xl mx-auto mb-10 leading-relaxed">
        Explora nuestro catálogo de propiedades exclusivas. Desde condos modernos en el centro
        hasta mansiones en los barrios más prestigiosos.
      </p>

      <!-- CTA buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
        <NuxtLink
          to="/propiedades"
          class="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Ver propiedades
          <svg class="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </NuxtLink>
        <a
          href="#featured"
          class="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 backdrop-blur-sm"
        >
          Propiedades destacadas
        </a>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 gap-8 max-w-lg mx-auto">
        <div>
          <div class="font-display text-3xl sm:text-4xl font-bold text-white">15+</div>
          <div class="text-sm text-surface-400 mt-1">Propiedades</div>
        </div>
        <div>
          <div class="font-display text-3xl sm:text-4xl font-bold text-white">10+</div>
          <div class="text-sm text-surface-400 mt-1">Zonas</div>
        </div>
        <div>
          <div class="font-display text-3xl sm:text-4xl font-bold text-white">$295K+</div>
          <div class="text-sm text-surface-400 mt-1">Desde</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Featured properties section -->
  <section id="featured" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold uppercase tracking-wider mb-3">
          Destacadas
        </span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
          Propiedades Destacadas
        </h2>
        <p class="text-surface-500 max-w-xl mx-auto">
          Las mejores oportunidades seleccionadas para ti en Ottawa.
        </p>
      </div>

      <div v-if="status === 'pending'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="i in 3" :key="i" class="rounded-2xl overflow-hidden">
          <div class="skeleton h-56 w-full" />
          <div class="p-5 space-y-3">
            <div class="skeleton h-5 w-3/4" />
            <div class="skeleton h-4 w-1/2" />
            <div class="skeleton h-4 w-full" />
          </div>
        </div>
      </div>

      <div v-else-if="featuredProperties.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PropertyCard
          v-for="property in featuredProperties"
          :key="property.id"
          :property="property"
        />
      </div>

      <div class="text-center mt-10">
        <NuxtLink
          to="/propiedades"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-900 text-white font-semibold hover:bg-surface-800 transition-colors"
        >
          Ver todas las propiedades
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>

  <!-- Value props section -->
  <section class="py-20 bg-surface-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
          ¿Por qué elegirnos?
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="group p-6 rounded-2xl bg-white border border-surface-200/80 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
            <svg class="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 class="font-display font-bold text-lg text-surface-900 mb-2">Búsqueda Inteligente</h3>
          <p class="text-surface-500 text-sm leading-relaxed">Filtra por zona, precio, tipo de propiedad y características para encontrar exactamente lo que buscas.</p>
        </div>

        <div class="group p-6 rounded-2xl bg-white border border-surface-200/80 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
            <svg class="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 class="font-display font-bold text-lg text-surface-900 mb-2">Propiedades Verificadas</h3>
          <p class="text-surface-500 text-sm leading-relaxed">Todas las propiedades son verificadas y actualizadas constantemente para garantizar información precisa.</p>
        </div>

        <div class="group p-6 rounded-2xl bg-white border border-surface-200/80 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
            <svg class="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
          </div>
          <h3 class="font-display font-bold text-lg text-surface-900 mb-2">Atención Personalizada</h3>
          <p class="text-surface-500 text-sm leading-relaxed">Contacta directamente al asesor de cada propiedad y recibe atención inmediata a tus consultas.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'PropiedadesOttawa — Encuentra tu propiedad ideal en Ottawa',
  description: 'Explora propiedades en venta en Ottawa, Canadá. Casas, condos, penthouses y más en las mejores zonas.',
})

const { data, status } = await useFetch('/api/properties')

const featuredProperties = computed(() => {
  if (!data.value?.properties) return []
  return data.value.properties.filter((p: any) => p.featured).slice(0, 6)
})
</script>
