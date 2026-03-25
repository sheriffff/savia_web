<template>
  <div class="bg-cream">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-4">Qué hacemos</h1>
      <p v-animate class="text-lg text-text-light max-w-2xl">
        Desarrollamos soluciones de inteligencia artificial aplicadas a la industria, el marketing y la formación.
      </p>
    </section>

    <!-- Services Detail -->
    <section class="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div v-animate class="bg-white rounded-2xl p-10 border border-warm">
          <svg class="w-14 h-14 text-primary mb-6" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="4"/><circle cx="14" cy="34" r="4"/><circle cx="34" cy="24" r="4"/><line x1="18" y1="14" x2="30" y2="24"/><line x1="18" y1="34" x2="30" y2="24"/></svg>
          <h2 class="font-heading text-2xl font-semibold text-primary mb-3">Machine Learning</h2>
          <p class="text-text-light leading-relaxed mb-4">
            Modelos predictivos y prescriptivos que transforman tus datos en ventaja competitiva.
          </p>
          <ul class="space-y-1 text-sm text-text-light">
            <li>Regresión y clasificación</li>
            <li>Series temporales</li>
            <li>Clustering y segmentación</li>
            <li>Optimización</li>
          </ul>
        </div>

        <div v-animate="{ delay: '0.1s' }" class="bg-white rounded-2xl p-10 border border-warm">
          <svg class="w-14 h-14 text-primary mb-6" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6"/></svg>
          <h2 class="font-heading text-2xl font-semibold text-primary mb-3">Visión por Computador</h2>
          <p class="text-text-light leading-relaxed mb-4">
            Análisis y procesamiento inteligente de imágenes y video.
          </p>
          <ul class="space-y-1 text-sm text-text-light">
            <li>Detección de objetos</li>
            <li>Clasificación de imágenes</li>
            <li>Procesamiento masivo de documentos</li>
            <li>OCR avanzado</li>
          </ul>
        </div>

        <div v-animate class="bg-white rounded-2xl p-10 border border-warm">
          <svg class="w-14 h-14 text-primary mb-6" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="24" width="8" height="18" rx="1"/><rect x="20" y="12" width="8" height="30" rx="1"/><rect x="34" y="18" width="8" height="24" rx="1"/></svg>
          <h2 class="font-heading text-2xl font-semibold text-primary mb-3">Dashboards</h2>
          <p class="text-text-light leading-relaxed mb-4">
            Analítica de datos avanzada con visualizaciones interactivas.
          </p>
          <ul class="space-y-1 text-sm text-text-light">
            <li>Tableau, Power BI, Looker</li>
            <li>Dashboards personalizados</li>
            <li>KPIs en tiempo real</li>
            <li>Reportes automatizados</li>
          </ul>
        </div>

        <div v-animate="{ delay: '0.1s' }" class="bg-white rounded-2xl p-10 border border-warm">
          <svg class="w-14 h-14 text-primary mb-6" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h32a2 2 0 012 2v24a2 2 0 01-2 2H16l-8 8V8a2 2 0 012-2z"/><path d="M16 18h16M16 24h10"/></svg>
          <h2 class="font-heading text-2xl font-semibold text-primary mb-3">LLMs</h2>
          <p class="text-text-light leading-relaxed mb-4">
            Integración de modelos de lenguaje en los procesos de tu empresa.
          </p>
          <ul class="space-y-1 text-sm text-text-light">
            <li>Asistentes conversacionales</li>
            <li>Procesamiento de documentos</li>
            <li>Automatización con IA generativa</li>
            <li>RAG y bases de conocimiento</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Key Advantages -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-16">Ventajas clave</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-animate class="text-center">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">Resultados medibles</h3>
            <p class="text-text-light text-sm">Cada solución se acompaña de métricas claras de impacto y ROI.</p>
          </div>
          <div v-animate="{ delay: '0.1s' }" class="text-center">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </div>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">Modelos explicables</h3>
            <p class="text-text-light text-sm">Transparencia total: entendemos y explicamos cada decisión del modelo.</p>
          </div>
          <div v-animate="{ delay: '0.2s' }" class="text-center">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
            </div>
            <h3 class="font-heading text-xl font-semibold text-primary mb-2">Formación y soporte</h3>
            <p class="text-text-light text-sm">Capacitamos a tu equipo para que domine las herramientas implementadas.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Timeline -->
    <section class="py-20 sm:py-28 bg-cream">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-16">Cómo trabajamos</h2>
        <div class="relative">
          <div class="absolute left-6 top-0 bottom-0 w-0.5 bg-primary/20 hidden sm:block"></div>
          <div v-for="(step, i) in [
            { title: 'Diagnóstico', time: '~2 semanas', desc: 'Análisis profundo de tus datos, procesos y oportunidades.' },
            { title: 'PoC funcional', time: '~4 semanas', desc: 'Prueba de concepto para validar la viabilidad técnica.' },
            { title: 'MVP validado', time: '~4 semanas', desc: 'Producto mínimo viable con resultados reales medibles.' },
            { title: 'Integración', time: '~4 semanas', desc: 'Despliegue en tu infraestructura con acompañamiento completo.' },
            { title: 'Soporte', time: 'Continuo', desc: 'Retraining trimestral y monitoreo de rendimiento.' },
          ]" :key="step.title" v-animate="{ delay: `${i * 0.1}s` }" class="relative flex gap-6 mb-10 last:mb-0">
            <div class="hidden sm:flex flex-shrink-0 w-12 h-12 bg-primary rounded-full items-center justify-center text-white font-medium z-10">
              {{ i + 1 }}
            </div>
            <div class="bg-white rounded-xl p-6 border border-warm flex-1">
              <div class="flex items-baseline gap-3 mb-1">
                <h3 class="font-heading text-xl font-semibold text-primary">{{ step.title }}</h3>
                <span class="text-xs text-text-light bg-cream px-2 py-0.5 rounded-full">{{ step.time }}</span>
              </div>
              <p class="text-sm text-text-light">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
