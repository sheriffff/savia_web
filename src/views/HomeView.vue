<script setup>
import { RouterLink } from 'vue-router'
import { contact } from '@/contact'
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative min-h-screen flex items-center justify-center bg-cream overflow-hidden">
      <div class="absolute top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 -right-20 w-96 h-96 bg-primary/3 rounded-full blur-3xl"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.02] rounded-full blur-3xl"></div>

      <div class="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <img v-animate src="/logo-savia.svg" alt="savIA" class="w-20 sm:w-24 h-auto mx-auto mb-8" />
        <h1 v-animate class="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary font-semibold leading-tight mb-6">
          Sembramos inteligencia,<br />cosechamos valor
        </h1>
        <p v-animate="{ delay: '0.2s' }" class="text-lg sm:text-xl text-text-light max-w-2xl mx-auto mb-10">
          Soluciones de inteligencia artificial que transforman datos en decisiones estratégicas para tu empresa.
        </p>
        <div v-animate="{ delay: '0.4s' }" class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            :href="contact.phone.whatsapp"
            target="_blank"
            class="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-primary-dark transition-colors"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Hablemos por WhatsApp
          </a>
          <a
            :href="contact.phone.href"
            class="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-primary hover:text-white transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            Llamar ahora
          </a>
        </div>
      </div>
    </section>

    <!-- Problem / Opportunity -->
    <section class="py-20 sm:py-28 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-16">
          El reto y la oportunidad
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-animate class="bg-cream rounded-2xl p-8 text-center">
            <div class="text-4xl font-heading font-bold text-primary mb-2">65%</div>
            <div class="text-sm font-medium text-text mb-2">Datos sin aprovechar</div>
            <p class="text-sm text-text-light">de los datos empresariales no se aprovechan.</p>
          </div>
          <div v-animate="{ delay: '0.1s' }" class="bg-cream rounded-2xl p-8 text-center">
            <div class="text-4xl font-heading font-bold text-primary mb-2">&gt;30%</div>
            <div class="text-sm font-medium text-text mb-2">Mercado en crecimiento</div>
            <p class="text-sm text-text-light">El mercado de IA en América Latina crece anualmente.</p>
          </div>
          <div v-animate="{ delay: '0.2s' }" class="bg-cream rounded-2xl p-8 text-center">
            <div class="text-4xl font-heading font-bold text-primary mb-2">70%</div>
            <div class="text-sm font-medium text-text mb-2">Modelos sin producción</div>
            <p class="text-sm text-text-light">de los modelos de IA no llegan a producción.</p>
          </div>
          <div v-animate="{ delay: '0.3s' }" class="bg-cream rounded-2xl p-8 text-center">
            <div class="text-4xl font-heading font-bold text-primary mb-2">!</div>
            <div class="text-sm font-medium text-text mb-2">Soluciones prácticas</div>
            <p class="text-sm text-text-light">Las empresas necesitan resultados, no solo consultoría.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Preview -->
    <section class="py-20 sm:py-28 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-4">
          Nuestros servicios
        </h2>
        <p v-animate class="text-text-light text-center max-w-2xl mx-auto mb-16">
          Soluciones integrales de inteligencia artificial adaptadas a las necesidades de tu negocio.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-animate class="bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-shadow">
            <svg class="w-12 h-12 text-primary mb-4" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="4"/><circle cx="14" cy="34" r="4"/><circle cx="34" cy="24" r="4"/><line x1="18" y1="14" x2="30" y2="24"/><line x1="18" y1="34" x2="30" y2="24"/></svg>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">Machine Learning</h3>
            <p class="text-sm text-text-light">Regresión, clasificación, time-series, clustering y optimización.</p>
          </div>
          <div v-animate="{ delay: '0.1s' }" class="bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-shadow">
            <svg class="w-12 h-12 text-primary mb-4" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6"/></svg>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">Visión por Computador</h3>
            <p class="text-sm text-text-light">Procesamiento y análisis de imágenes con IA.</p>
          </div>
          <div v-animate="{ delay: '0.2s' }" class="bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-shadow">
            <svg class="w-12 h-12 text-primary mb-4" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="24" width="8" height="18" rx="1"/><rect x="20" y="12" width="8" height="30" rx="1"/><rect x="34" y="18" width="8" height="24" rx="1"/></svg>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">Dashboards</h3>
            <p class="text-sm text-text-light">Analítica de datos avanzada y visualización interactiva.</p>
          </div>
          <div v-animate="{ delay: '0.3s' }" class="bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-shadow">
            <svg class="w-12 h-12 text-primary mb-4" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h32a2 2 0 012 2v24a2 2 0 01-2 2H16l-8 8V8a2 2 0 012-2z"/><path d="M16 18h16M16 24h10"/></svg>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">LLMs</h3>
            <p class="text-sm text-text-light">Integración de modelos de lenguaje en tu workflow.</p>
          </div>
        </div>
        <div class="text-center mt-12">
          <RouterLink to="/servicios" class="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors">
            Ver todos los servicios
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Trust -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 v-animate class="font-heading text-2xl text-text-light font-medium mb-12">Confían en nosotros</h2>
        <div v-animate class="flex items-center justify-center gap-12 sm:gap-16 flex-wrap">
          <span class="text-2xl font-semibold text-text-light/30 font-heading">Bancolombia</span>
          <span class="text-2xl font-semibold text-text-light/30 font-heading">Grupo Nutresa</span>
          <span class="text-2xl font-semibold text-text-light/30 font-heading">Rappi</span>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 sm:py-28 bg-primary">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-white font-semibold mb-4">
          ¿Listo para transformar tus datos en decisiones?
        </h2>
        <p v-animate class="text-white/70 text-lg mb-10">
          Agenda una conversación gratuita y descubre cómo la IA puede impulsar tu negocio.
        </p>
        <div v-animate="{ delay: '0.2s' }" class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            :href="contact.phone.whatsapp"
            target="_blank"
            class="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-cream transition-colors"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
          <a
            :href="contact.phone.href"
            class="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-primary transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            Llamar
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
