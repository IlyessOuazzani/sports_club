import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '@/stores/auth'
import HomeView from '@/views/HomeView.vue'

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
    path: '/sports/:sport',
    name: 'sport-detail',
    component: () => import('@/views/SportDetailView.vue'),
    meta: { title: 'SportDetailView' },
  },

  {
    path: '/explore',
    name: 'explore',
    component: () => import('@/views/ExploreView.vue'),
    meta: { title: 'Explore' },
  },

  {
    path: '/article/:id',
    name: 'article',
    component: () => import('@/views/ArticleDetail.vue'),
    meta: { title: 'Article' },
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
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, saved) => saved || { top: 0 },
})

router.beforeEach((to) => {
  document.title = `${to.meta.title} — Sport Club`

  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { name: 'auth', query: { next: to.fullPath } }
  }

  if (to.meta.guestOnly && isAuthenticated()) {
    return { name: 'profile' }
  }
})

export default router