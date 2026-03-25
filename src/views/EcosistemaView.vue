<script setup>
const categories = [
  { name: 'Lenguajes de programación', items: ['Python', 'SQL', 'R', 'JavaScript', 'Bash', 'HTML/CSS'] },
  { name: 'Machine Learning', items: ['NumPy', 'Pandas', 'Seaborn', 'Matplotlib', 'SciPy', 'Scikit-learn', 'XGBoost'] },
  { name: 'Procesamiento de lenguaje natural', items: ['spaCy', 'NLTK', 'fastText'] },
  { name: 'Visión por computador', items: ['OpenCV', 'YOLO', 'Keras'] },
  { name: 'Interfaces y UIs', items: ['Streamlit', 'Plotly', 'Dash', 'Tkinter'] },
  { name: 'Dashboarding', items: ['Tableau', 'Power BI', 'Looker', 'PostHog'] },
  { name: 'DevOps & MLOps', items: ['Git', 'CircleCI', 'Jenkins', 'Docker', 'Langfuse', 'PostHog'] },
  { name: 'Testing y QA', items: ['Pytest', 'Unittest', 'Great Expectations'] },
  { name: 'APIs', items: ['Flask', 'FastAPI', 'Sanic'] },
  { name: 'Bases de datos', items: ['SQL', 'NoSQL', 'Supabase'] },
]
</script>

<template>
  <div class="bg-cream">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-4">Ecosistema Técnico</h1>
      <p v-animate class="text-lg text-text-light max-w-2xl">
        Las herramientas y tecnologías que utilizamos para construir soluciones de IA robustas y escalables.
      </p>
    </section>

    <!-- Tech Grid -->
    <section class="pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="(cat, i) in categories"
          :key="cat.name"
          v-animate="{ delay: `${(i % 4) * 0.1}s` }"
          class="bg-white rounded-2xl p-8 border border-warm"
        >
          <h3 class="font-heading text-xl font-semibold text-primary mb-4">{{ cat.name }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="item in cat.items"
              :key="item"
              class="bg-cream text-text px-3 py-1.5 rounded-lg text-sm border border-warm hover:border-primary/30 transition-colors"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
