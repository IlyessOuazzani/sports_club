import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

// 1. On importe notre store d'authentification
import { useAuth } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Home' },
  },
  {
    path: '/sports',
    name: 'sports',
    component: () => import('@/views/SportsView.vue'),
    meta: { title: 'Sports' },
  },
  {
    path: '/sports/:title',
    name: 'sport-detail',
    component: () => import('@/views/SportDetailView.vue'),
    meta: { title: 'Sport News' },
  },
  {
    path: '/my-sports',
    name: 'my-sports',
    component: () => import('@/views/MySportsView.vue'),
    meta: { title: 'My Sports', requiresAuth: true },
  },
  {
    path: '/auth',
    name: 'auth',
    component: () => import('@/views/AuthView.vue'),
    meta: { title: 'Member area', guestOnly: true },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { title: 'My profile', requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Page not found' },
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, saved) => saved || { top: 0 },
})

router.beforeEach((to) => {
  document.title = `${to.meta.title} — Sport Club`

  // 2. On récupère l'état de connexion actuel
  const { isLoggedIn } = useAuth()

  // 3. On remplace isAuthenticated() par isLoggedIn.value
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return { name: 'auth', query: { next: to.fullPath } }
  }

  if (to.meta.guestOnly && isLoggedIn.value) {
    return { name: 'profile' }
  }
})

export default router