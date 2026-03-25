<template>
  <div class="bg-cream">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-6">Quiénes somos</h1>
      <p v-animate class="text-lg text-text-light max-w-3xl leading-relaxed">
        savIA es una startup colombiana especializada en el desarrollo de soluciones de inteligencia artificial
        aplicadas a la industria, el marketing y la formación. Contamos con un equipo liderado por expertos
        con experiencia comprobada en grandes empresas y centros de investigación.
      </p>
    </section>

    <!-- Team -->
    <section class="pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <h2 v-animate class="font-heading text-3xl text-primary font-semibold text-center mb-16">Nuestro equipo</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <!-- Jefferson -->
        <div v-animate class="bg-white rounded-2xl p-8 border border-warm text-center">
          <img
            src="/images/team/jefferson.png"
            alt="Jefferson Martínez López"
            class="w-36 h-36 rounded-full mx-auto mb-6 object-cover"
          />
          <h3 class="font-heading text-2xl font-semibold text-primary">Jefferson Martínez López</h3>
          <p class="text-primary-light font-medium mt-1">CCO</p>
          <div class="mt-3 space-y-0.5 text-sm text-text-light">
            <p>Mag. Física</p>
            <p>Gerente y Director, Espacio Biosfera</p>
          </div>
          <div class="mt-6 flex items-center justify-center gap-3">
            <a href="https://biosferaconsultoria.com/" target="_blank" class="inline-flex items-center gap-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-6 py-2.5 rounded-full text-base font-medium hover:from-teal-700 hover:to-emerald-700 shadow-md hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              Biosfera Consultoría
            </a>
          </div>
        </div>

        <!-- Manuel -->
        <div v-animate="{ delay: '0.15s' }" class="bg-white rounded-2xl p-8 border border-warm text-center">
          <img
            src="/images/team/manuel.png"
            alt="Manuel López Sheriff"
            class="w-36 h-36 rounded-full mx-auto mb-6 object-cover"
          />
          <h3 class="font-heading text-2xl font-semibold text-primary">Manuel López Sheriff</h3>
          <p class="text-primary-light font-medium mt-1">CTO</p>
          <div class="mt-3 space-y-0.5 text-sm text-text-light">
            <p>Matemático y Físico</p>
            <p>Mag. Matemáticas Aplicadas, París</p>
            <p>Dr. (Doctorado)</p>
          </div>
          <div class="mt-6 flex items-center justify-center gap-3">
            <a href="https://github.com/sheriffff" target="_blank" class="w-10 h-10 bg-cream rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" aria-label="GitHub">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="https://linkedin.com/in/sheriff-data" target="_blank" class="w-10 h-10 bg-cream rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" aria-label="LinkedIn">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="/docs/CV_MLS_EN.pdf" download class="w-10 h-10 bg-cream rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" aria-label="Descargar CV">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
