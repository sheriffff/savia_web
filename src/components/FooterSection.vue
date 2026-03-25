<script setup>
import { contact } from '@/contact'
</script>

<template>
  <footer class="bg-primary-dark text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <img src="/logo-savia.svg" alt="savIA" class="h-8 brightness-0 invert" />
            <span class="font-heading text-2xl font-semibold">sav<span class="font-bold">IA</span></span>
          </div>
          <p class="text-white/70 text-sm leading-relaxed">
            Sembramos inteligencia,<br />cosechamos valor.
          </p>
        </div>

        <div>
          <h3 class="font-heading text-lg font-semibold mb-4">Empresa</h3>
          <ul class="space-y-2 text-sm text-white/70">
            <li><router-link to="/nosotros" class="hover:text-white transition-colors">Nosotros</router-link></li>
            <li><router-link to="/servicios" class="hover:text-white transition-colors">Servicios</router-link></li>
            <li><router-link to="/formacion" class="hover:text-white transition-colors">Formación</router-link></li>
            <li><router-link to="/blog" class="hover:text-white transition-colors">Blog</router-link></li>
          </ul>
        </div>

        <div>
          <h3 class="font-heading text-lg font-semibold mb-4">Servicios</h3>
          <ul class="space-y-2 text-sm text-white/70">
            <li>Machine Learning</li>
            <li>Visión por Computador</li>
            <li>Dashboards</li>
            <li>LLMs</li>
          </ul>
        </div>

        <div>
          <h3 class="font-heading text-lg font-semibold mb-4">Contacto</h3>
          <ul class="space-y-2 text-sm text-white/70">
            <li>
              <a :href="contact.phone.href" class="hover:text-white transition-colors">{{ contact.phone.display }}</a>
            </li>
            <li>
              <a :href="contact.email.href" class="hover:text-white transition-colors break-all">
                {{ contact.email.address }}
              </a>
            </li>
            <li>{{ contact.location.city }}</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 mt-12 pt-8 text-center text-sm text-white/50">
        &copy; {{ new Date().getFullYear() }} savIA Inteligencia Artificial. Todos los derechos reservados.
      </div>
    </div>
  </footer>
</template>
