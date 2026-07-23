<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink, RouterView } from 'vue-router'
import { useAuth } from '@/stores/auth'
import { useSaved } from '@/stores/saved'

const { user, isLoggedIn, logout } = useAuth()
const { count } = useSaved()
const router = useRouter()
const menuOpen = ref(false)

function signOut() {
  logout()
  menuOpen.value = false
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="topbar">
    <div class="wrap topbar__inner">
      <RouterLink to="/" class="brand" @click="menuOpen = false">
        <span class="brand__bib">01</span>
        <span class="brand__name">Sport<span>Club</span></span>
      </RouterLink>

      <button
        class="burger"
        :aria-expanded="menuOpen"
        aria-controls="nav"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? 'Close' : 'Menu' }}
      </button>

      <nav id="nav" class="nav" :class="{ 'nav--open': menuOpen }">
        <RouterLink to="/" @click="menuOpen = false">News</RouterLink>
        <RouterLink to="/sports" @click="menuOpen = false">Sports</RouterLink>
        <RouterLink to="/explore" @click="menuOpen = false">Explore</RouterLink>

        <template v-if="isLoggedIn">
          <RouterLink to="/profile" @click="menuOpen = false">
            {{ user.firstName }}
            <span v-if="count" class="badge">{{ count }}</span>
          </RouterLink>
          <button class="btn btn--ghost btn--small" @click="signOut">Log out</button>
        </template>

        <template v-else>
          <RouterLink to="/auth?mode=login" @click="menuOpen = false">Log in</RouterLink>
          <RouterLink class="btn btn--small" to="/auth?mode=register" @click="menuOpen = false">
            Sign up
          </RouterLink>
        </template>
      </nav>
    </div>
  </header>

  <main>
    <RouterView />
  </main>

  <footer class="footer">
    <div class="wrap footer__inner">
      <p class="eyebrow">Sport Club — Six sections, one news feed</p>
      <p class="eyebrow">Municipal sports hall · 8 Lime Street</p>
    </div>
  </footer>
</template>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--chalk);
  border-bottom: 1px solid var(--rule);
}

.topbar__inner {
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 76px;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: auto;
}

.brand__bib {
  font-family: var(--data);
  font-weight: 700;
  font-size: 0.76rem;
  background: var(--ink);
  color: var(--lemon);
  padding: 4px 7px;
  border-radius: var(--radius);
}

.brand__name {
  font-family: var(--display);
  font-size: 1.5rem;
  text-transform: uppercase;
}

.brand__name span {
  color: var(--azure);
}

.nav {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 0.92rem;
  font-weight: 600;
}

.nav a:not(.btn) {
  padding-bottom: 3px;
  border-bottom: 2px solid transparent;
}

.nav a:not(.btn):hover,
.nav a.router-link-active:not(.btn) {
  border-color: var(--lemon);
}

.badge {
  font-family: var(--data);
  font-size: 0.66rem;
  background: var(--azure);
  color: #fff;
  border-radius: 999px;
  padding: 1px 6px;
  margin-left: 4px;
}

.burger {
  display: none;
  border: 2px solid var(--ink);
  background: transparent;
  border-radius: 999px;
  padding: 8px 18px;
  font-weight: 700;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  cursor: pointer;
}

.footer {
  margin-top: 100px;
  border-top: 1px solid var(--rule);
  padding: 28px 0;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 800px) {
  .burger {
    display: block;
  }

  .nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding: 8px 0 24px;
  }

  .nav--open {
    display: flex;
  }
}

.dropdown {
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
}

.dropdown__title {
  display: flex;
  align-items: center;
  height: 100%;
  padding-bottom: 3px;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
}

.dropdown:hover .dropdown__title {
  border-color: var(--lemon);
}

</style>