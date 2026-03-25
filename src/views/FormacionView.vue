<template>
  <div class="bg-cream">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-4">Formación</h1>
      <p v-animate class="text-lg text-text-light max-w-2xl">
        Hemos formado a más de 300 profesionales en IA, Python y Data Science en empresas e instituciones de referencia.
      </p>
    </section>

    <!-- Stats -->
    <section class="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div v-animate class="bg-white rounded-2xl p-10 border border-warm text-center">
          <div class="text-5xl font-heading font-bold text-primary mb-2">300+</div>
          <div class="text-sm font-medium text-text">Profesionales</div>
          <p class="text-xs text-text-light mt-1">Formados en tecnologías de IA</p>
        </div>
        <div v-animate="{ delay: '0.1s' }" class="bg-white rounded-2xl p-10 border border-warm text-center">
          <div class="text-5xl font-heading font-bold text-primary mb-2">6+</div>
          <div class="text-sm font-medium text-text">Empresas clave</div>
          <p class="text-xs text-text-light mt-1">IBM, Ironhack, ESESA y más</p>
        </div>
        <div v-animate="{ delay: '0.2s' }" class="bg-white rounded-2xl p-10 border border-warm text-center">
          <div class="text-5xl font-heading font-bold text-primary mb-2">100%</div>
          <div class="text-sm font-medium text-text">Satisfacción</div>
          <p class="text-xs text-text-light mt-1">En programas formativos</p>
        </div>
      </div>
    </section>

    <!-- Teaching Experience -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-4">Experiencia docente</h2>
        <p v-animate class="text-center text-text-light mb-16 max-w-2xl mx-auto">
          Liderada por Manuel López Sheriff — Matemático, Físico, Mag. Matemáticas (París), Dr. —
          con años de experiencia formando profesionales en tres idiomas.
        </p>

        <div class="space-y-6">
          <div v-for="(exp, i) in [
            { org: 'IBM & SkillUp Online', years: '2022 – 2023', desc: 'Webinars internacionales de Introducción a Data Analytics en español, francés e inglés.', highlight: 'Programa más popular: 32+ estrellas en GitHub' },
            { org: 'Ironhack Madrid', years: '2020 – 2021', desc: 'Lead instructor del bootcamp de Data Analytics. Programa intensivo de 9 semanas en Python y Data.', highlight: 'Más de 100 estudiantes formados' },
            { org: 'ESESA — Máster Big Data & IA', years: '2024 – 2025', desc: 'Módulo de Machine Learning Aplicado: pandas, scikit-learn, regresión, clasificación, árboles de decisión.', highlight: 'Málaga, España' },
            { org: 'PyCon', years: '2023', desc: 'Tutorial sobre JupyterLite para la comunidad Python internacional.', highlight: 'Conferencia internacional' },
          ]" :key="exp.org" v-animate="{ delay: `${i * 0.1}s` }" class="bg-cream rounded-xl p-6 border border-warm">
            <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
              <h3 class="font-heading text-xl font-semibold text-primary">{{ exp.org }}</h3>
              <span class="text-sm text-text-light">{{ exp.years }}</span>
            </div>
            <p class="text-text-light text-sm mb-2">{{ exp.desc }}</p>
            <span class="text-xs text-primary-light font-medium">{{ exp.highlight }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Training Areas -->
    <section class="py-20 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 v-animate class="font-heading text-3xl sm:text-4xl text-primary font-semibold text-center mb-12">Áreas de formación</h2>
        <div v-animate class="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          <span v-for="area in ['Python', 'Data Analytics', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Visualización de datos', 'SQL', 'Estadística', 'Deep Learning', 'NLP', 'Jupyter', 'Git']"
            :key="area"
            class="bg-white text-primary px-5 py-2.5 rounded-full text-sm font-medium border border-primary/10">
            {{ area }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>
