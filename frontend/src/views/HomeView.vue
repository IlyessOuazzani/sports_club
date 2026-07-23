<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import ArticleCard from '@/components/ArticleCard.vue'
import { fetchArticles } from '@/services/api'
import { useAuth } from '@/stores/auth'

const { user, isLoggedIn, displayName } = useAuth()

const articles = ref([])
const forYou = ref([])
const loading = ref(true)
const error = ref('')

const lead = computed(() => articles.value[0])
const rest = computed(() => articles.value.slice(1, 7))

onMounted(async () => {
  try {
    articles.value = await fetchArticles()

    const favorites = user.value?.favoriteSports || []
    if (isLoggedIn.value && favorites.length) {
      forYou.value = await fetchArticles({ sports: favorites, limit: 3 })
    }
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <p class="eyebrow">2026 season · Six sections</p>
      <h1 class="hero__title">
        Everything moving<br />
        <span>at the club</span>
      </h1>
      <p class="hero__lead">
        <template v-if="isLoggedIn">
          Welcome back, {{ displayName }}. Your feed is set to
          {{ user.favoriteSports?.join(', ') || 'no sports yet' }}.
        </template>
        <template v-else>
          Results, signings, timetables, tournaments. One account is all it takes to keep only the
          sports you follow.
        </template>
      </p>
      <div class="hero__actions">
        <RouterLink class="btn" :to="isLoggedIn ? '/profile' : '/auth?mode=register'">
          {{ isLoggedIn ? 'My profile' : 'Join the club' }}
        </RouterLink>
        <RouterLink class="btn btn--ghost" to="/explore">Browse by sport</RouterLink>
      </div>
    </div>
  </section>

  <p v-if="error" class="wrap alert">{{ error }}</p>
  <p v-else-if="loading" class="wrap state">Loading the feed…</p>

  <template v-else>
    <section class="wrap section">
      <p class="eyebrow rule">Lead story</p>
      <ArticleCard v-if="lead" :article="lead" :rank="1" featured />
    </section>

    <section v-if="forYou.length" class="wrap section">
      <p class="eyebrow rule">Your sports</p>
      <div class="grid">
        <ArticleCard v-for="article in forYou" :key="article.id" :article="article" />
      </div>
    </section>

    <section class="wrap section">
      <p class="eyebrow rule">Latest</p>
      <div class="grid">
        <ArticleCard
          v-for="(article, i) in rest"
          :key="article.id"
          :article="article"
          :rank="i + 2"
        />
      </div>
      <RouterLink class="btn btn--ghost more" to="/explore">See all news</RouterLink>
    </section>
  </template>
</template>

<style scoped>
.hero {
  padding: 76px 0 60px;
  border-bottom: 1px solid var(--rule);
}

.hero__title {
  font-size: clamp(3rem, 11vw, 7rem);
  margin: 14px 0 20px;
}

.hero__title span {
  color: var(--azure);
}

.hero__lead {
  max-width: 48ch;
  font-size: 1.1rem;
  color: var(--ink-soft);
  margin-bottom: 28px;
}

.hero__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.section {
  padding-top: 56px;
}

.rule {
  padding-bottom: 12px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--rule);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 44px 32px;
}

.more {
  margin-top: 44px;
}

.state {
  padding: 70px 0;
  font-family: var(--data);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
}
</style>