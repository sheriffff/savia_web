<script setup>
import { contact } from '@/contact'
</script>

<template>
  <div class="bg-cream min-h-screen">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-4">Contacto</h1>
      <p v-animate class="text-lg text-text-light max-w-2xl">
        ¿Tienes un proyecto en mente? Hablemos sobre cómo la inteligencia artificial puede transformar tu negocio.
      </p>
    </section>

    <!-- Contact Cards -->
    <section class="pb-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <!-- WhatsApp -->
        <a
          v-animate
          :href="contact.phone.whatsapp"
          target="_blank"
          class="bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-all group block"
        >
          <div class="w-14 h-14 bg-[#25D366]/10 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </div>
          <h3 class="font-heading text-xl font-semibold text-primary mb-2">WhatsApp</h3>
          <p class="text-text-light text-sm mb-3">Escríbenos directamente para una respuesta rápida.</p>
          <span class="text-primary font-medium text-sm group-hover:translate-x-1 inline-block transition-transform">{{ contact.phone.display }} &rarr;</span>
        </a>

        <!-- Phone -->
        <a
          v-animate="{ delay: '0.1s' }"
          :href="contact.phone.href"
          class="bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-all group block"
        >
          <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
          </div>
          <h3 class="font-heading text-xl font-semibold text-primary mb-2">Teléfono</h3>
          <p class="text-text-light text-sm mb-3">Llámanos para hablar directamente con nuestro equipo.</p>
          <span class="text-primary font-medium text-sm group-hover:translate-x-1 inline-block transition-transform">{{ contact.phone.display }} &rarr;</span>
        </a>
      </div>

      <!-- Email -->
      <a
        v-animate="{ delay: '0.2s' }"
        :href="contact.email.href"
        class="block bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-all group"
      >
        <div class="flex flex-col sm:flex-row sm:items-center gap-4">
          <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <div>
            <h3 class="font-heading text-xl font-semibold text-primary mb-1">Correo electrónico</h3>
            <span class="text-primary-light font-medium group-hover:translate-x-1 inline-block transition-transform">{{ contact.email.address }} &rarr;</span>
          </div>
        </div>
      </a>

      <!-- Location -->
      <div v-animate="{ delay: '0.3s' }" class="mt-12 text-center text-text-light">
        <p class="font-heading text-lg text-primary font-medium mb-1">{{ contact.location.city }}</p>
        <p class="text-sm">{{ contact.location.region }}</p>
      </div>
    </section>
  </div>
</template>
