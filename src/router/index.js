import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    { path: '/servicios', name: 'servicios', component: () => import('@/views/ServiciosView.vue') },
    { path: '/casos-de-exito', name: 'casos', component: () => import('@/views/CasosExitoView.vue') },
    { path: '/nosotros', name: 'nosotros', component: () => import('@/views/NosotrosView.vue') },
    { path: '/formacion', name: 'formacion', component: () => import('@/views/FormacionView.vue') },
    { path: '/ecosistema-tecnico', name: 'ecosistema', component: () => import('@/views/EcosistemaView.vue') },
    { path: '/blog', name: 'blog', component: () => import('@/views/BlogView.vue') },
    { path: '/blog/:slug', name: 'blog-post', component: () => import('@/views/BlogPostView.vue') },
    { path: '/contacto', name: 'contacto', component: () => import('@/views/ContactoView.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
