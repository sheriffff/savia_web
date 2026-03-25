<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { name: 'Inicio', to: '/' },
  { name: 'Servicios', to: '/servicios' },
  { name: 'Casos de éxito', to: '/casos-de-exito' },
  { name: 'Formación', to: '/formacion' },
  { name: 'Ecosistema Técnico', to: '/ecosistema-tecnico' },
  { name: 'Nosotros', to: '/nosotros' },
  { name: 'Blog', to: '/blog' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 20
}

watch(() => route.path, () => { isMenuOpen.value = false })

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <router-link to="/" class="flex items-center gap-2">
          <img src="/logo-savia.svg" alt="savIA" class="h-8 lg:h-10 w-auto" />
          <span class="font-heading text-xl lg:text-2xl text-primary font-semibold">
            sav<span class="font-bold">IA</span>
          </span>
        </router-link>

        <div class="hidden lg:flex items-center gap-5">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-sm text-text hover:text-primary transition-colors"
            :class="{ 'text-primary font-medium': route.path === link.to }"
          >
            {{ link.name }}
          </router-link>
          <router-link
            to="/contacto"
            class="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors"
          >
            Contacto
          </router-link>
        </div>

        <button @click="isMenuOpen = !isMenuOpen" class="lg:hidden p-2" aria-label="Menú">
          <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <transition name="slide">
      <div v-if="isMenuOpen" class="lg:hidden bg-cream/95 backdrop-blur-md border-t border-warm">
        <div class="px-4 py-4 space-y-1">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="block py-2.5 text-text hover:text-primary transition-colors"
            :class="{ 'text-primary font-medium': route.path === link.to }"
          >
            {{ link.name }}
          </router-link>
          <router-link
            to="/contacto"
            class="block bg-primary text-white px-5 py-3 rounded-full text-center font-medium mt-3"
          >
            Contacto
          </router-link>
        </div>
      </div>
    </transition>
  </nav>
</template>
