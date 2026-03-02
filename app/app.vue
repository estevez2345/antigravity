<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation -->
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-surface-200/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2.5 group">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span class="font-display font-bold text-lg text-surface-900 tracking-tight">
              Propiedades<span class="text-brand-600">Ottawa</span>
            </span>
          </NuxtLink>

          <!-- Nav Links -->
          <nav class="hidden sm:flex items-center gap-1">
            <NuxtLink
              to="/"
              class="px-4 py-2 rounded-lg text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
            >
              Inicio
            </NuxtLink>
            <NuxtLink
              to="/propiedades"
              class="px-4 py-2 rounded-lg text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
            >
              Propiedades
            </NuxtLink>
          </nav>

          <!-- Mobile menu button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="sm:hidden p-2 rounded-lg text-surface-500 hover:text-surface-700 hover:bg-surface-100 transition-colors"
          >
            <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Mobile menu -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div v-if="mobileMenuOpen" class="sm:hidden pb-4 border-t border-surface-100 pt-3">
            <NuxtLink
              to="/"
              class="block px-4 py-2.5 rounded-lg text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 transition-all"
              @click="mobileMenuOpen = false"
            >
              Inicio
            </NuxtLink>
            <NuxtLink
              to="/propiedades"
              class="block px-4 py-2.5 rounded-lg text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 transition-all"
              @click="mobileMenuOpen = false"
            >
              Propiedades
            </NuxtLink>
          </div>
        </Transition>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer class="bg-surface-900 text-surface-300 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Brand -->
          <div>
            <div class="flex items-center gap-2.5 mb-4">
              <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span class="font-display font-bold text-white">PropiedadesOttawa</span>
            </div>
            <p class="text-sm text-surface-400 leading-relaxed">
              Tu portal de confianza para encontrar la propiedad perfecta en Ottawa, Canadá.
            </p>
          </div>

          <!-- Links -->
          <div>
            <h4 class="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Navegación</h4>
            <ul class="space-y-2">
              <li><NuxtLink to="/" class="text-sm hover:text-brand-400 transition-colors">Inicio</NuxtLink></li>
              <li><NuxtLink to="/propiedades" class="text-sm hover:text-brand-400 transition-colors">Propiedades</NuxtLink></li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h4 class="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Contacto</h4>
            <ul class="space-y-2 text-sm">
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@propiedadesottawa.ca
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +1 (613) 555-0199
              </li>
              <li class="flex items-center gap-2">
                <svg class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Ottawa, ON, Canadá
              </li>
            </ul>
          </div>
        </div>

        <div class="border-t border-surface-700/50 mt-8 pt-8 text-center text-xs text-surface-500">
          &copy; {{ new Date().getFullYear() }} PropiedadesOttawa. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>
