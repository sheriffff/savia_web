<script setup>
import { posts } from '@/content/blog/posts.js'
</script>

<template>
  <div class="bg-cream min-h-screen">
    <!-- Hero -->
    <section class="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 v-animate class="font-heading text-4xl sm:text-5xl lg:text-6xl text-primary font-semibold mb-4">Blog</h1>
      <p v-animate class="text-lg text-text-light max-w-2xl">
        Reflexiones y conocimiento sobre inteligencia artificial aplicada.
      </p>
    </section>

    <!-- Posts -->
    <section class="pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <router-link
          v-for="post in posts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          v-animate
          class="block bg-white rounded-2xl p-8 border border-warm hover:shadow-lg transition-shadow group"
        >
          <time class="text-sm text-text-light">{{ post.date }}</time>
          <h2 class="font-heading text-2xl text-primary font-semibold mt-2 mb-3 group-hover:text-primary-dark transition-colors">
            {{ post.title }}
          </h2>
          <p class="text-text-light text-sm leading-relaxed">{{ post.excerpt }}</p>
          <span class="inline-block mt-4 text-primary-light font-medium text-sm group-hover:translate-x-1 transition-transform">
            Leer más &rarr;
          </span>
        </router-link>
      </div>

      <div v-if="posts.length === 0" class="text-center py-20 text-text-light">
        Próximamente publicaremos contenido. ¡Vuelve pronto!
      </div>
    </section>
  </div>
</template>
