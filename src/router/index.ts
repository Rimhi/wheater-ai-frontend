import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Importar vistas
import HomeView from '@/views/HomeView.vue'
import ChatView from '@/views/ChatView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Clima',
    },
  },
  {
    path: '/chat/:id?',
    name: 'chat',
    component: ChatView,
    meta: {
      title: 'Chat del Clima',
    },
  },
  // Ruta 404 - Not Found
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || 'Weather App'} | Weather AI`
  next()
})

export default router
