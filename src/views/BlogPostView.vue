<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marked } from 'marked'
import { posts } from '@/content/blog/posts.js'

const route = useRoute()
const router = useRouter()
const post = ref(null)
const content = ref('')

const modules = import.meta.glob('/src/content/blog/*.md', { query: '?raw', import: 'default' })

onMounted(async () => {
  const slug = route.params.slug
  post.value = posts.find(p => p.slug === slug)

  if (!post.value) {
    router.push('/blog')
    return
  }

  const loader = modules[`/src/content/blog/${slug}.md`]
  if (loader) {
    const raw = await loader()
    const withoutFrontmatter = raw.replace(/^---[\s\S]*?---\n/, '')
    content.value = marked(withoutFrontmatter)
  }
})
</script>

<template>
  <div class="bg-cream min-h-screen">
    <article v-if="post" class="pt-32 pb-28 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <router-link to="/blog" class="inline-flex items-center gap-1 text-primary-light hover:text-primary mb-8 text-sm font-medium transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
        Volver al blog
      </router-link>
      <time class="block text-sm text-text-light mb-3">{{ post.date }}</time>
      <h1 class="font-heading text-3xl sm:text-4xl lg:text-5xl text-primary font-semibold mb-10 leading-tight">
        {{ post.title }}
      </h1>
      <div class="prose" v-html="content"></div>
    </article>
  </div>
</template>
