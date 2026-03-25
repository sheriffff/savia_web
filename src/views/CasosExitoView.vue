<template>
  <div class="bg-cream">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-4">Casos de éxito</h1>
      <p v-animate class="text-lg text-text-light max-w-2xl">
        Soluciones reales que generan impacto medible en empresas de múltiples industrias.
      </p>
    </section>

    <!-- Case Studies -->
    <section class="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div v-animate class="bg-white rounded-2xl p-10 border border-warm hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h3 class="font-heading text-2xl font-semibold text-primary mb-3">Predicción de riesgo crediticio</h3>
          <p class="text-text-light leading-relaxed">
            Modelos de scoring para pequeñas y medianas empresas. Desafío a la banca clásica con algoritmos que evalúan el riesgo de forma más precisa y justa.
          </p>
          <div class="mt-4 flex gap-2">
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Finanzas</span>
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Banca</span>
          </div>
        </div>

        <div v-animate="{ delay: '0.1s' }" class="bg-white rounded-2xl p-10 border border-warm hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          </div>
          <h3 class="font-heading text-2xl font-semibold text-primary mb-3">Predicción de baja de clientes</h3>
          <p class="text-text-light leading-relaxed">
            Modelos para anticipar cancelaciones y fugas a la competencia. Rankings de peligrosidad semanal para acción preventiva.
          </p>
          <div class="mt-4 flex gap-2">
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Telco</span>
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Marketing</span>
          </div>
        </div>

        <div v-animate class="bg-white rounded-2xl p-10 border border-warm hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
          </div>
          <h3 class="font-heading text-2xl font-semibold text-primary mb-3">Segmentación de usuarios</h3>
          <p class="text-text-light leading-relaxed">
            Análisis de redes sociales, optimización de campañas, perfiles de personalidad y marketing dirigido basado en datos.
          </p>
          <div class="mt-4 flex gap-2">
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Marketing</span>
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Redes sociales</span>
          </div>
        </div>

        <div v-animate="{ delay: '0.1s' }" class="bg-white rounded-2xl p-10 border border-warm hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </div>
          <h3 class="font-heading text-2xl font-semibold text-primary mb-3">Visión por computador y Chatbots</h3>
          <p class="text-text-light leading-relaxed">
            Procesamiento masivo de documentos y asistentes conversacionales inteligentes para automatizar procesos internos.
          </p>
          <div class="mt-4 flex gap-2">
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">DeepTech</span>
            <span class="text-xs bg-cream text-text-light px-3 py-1 rounded-full">Automatización</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Industries -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-12">Industrias</h2>
        <div v-animate class="flex flex-wrap justify-center gap-3">
          <span v-for="industry in ['Finanzas', 'Telco', 'Sostenibilidad', 'Salud', 'Marketing', 'Educación', 'Banca', 'DeepTech']"
            :key="industry"
            class="bg-cream text-primary px-5 py-2.5 rounded-full text-sm font-medium border border-primary/10">
            {{ industry }}
          </span>
        </div>
      </div>
    </section>

    <!-- Client Logos -->
    <section class="py-20 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 v-animate class="font-heading text-2xl text-text-light font-medium mb-12">Empresas que confían en nosotros</h2>
        <div v-animate class="flex items-center justify-center gap-12 sm:gap-16 flex-wrap">
          <span class="text-2xl font-semibold text-text-light/30 font-heading">Bancolombia</span>
          <span class="text-2xl font-semibold text-text-light/30 font-heading">Grupo Nutresa</span>
          <span class="text-2xl font-semibold text-text-light/30 font-heading">Rappi</span>
        </div>
      </div>
    </section>
  </div>
</template>
