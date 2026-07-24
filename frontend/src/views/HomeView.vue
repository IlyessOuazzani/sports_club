<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import ArticleCard from '@/components/ArticleCard.vue'

import { useAuth } from '@/stores/auth'

const { user, isLoggedIn, displayName } = useAuth()

const articles = ref([])
const forYou = ref([])
const userSportsNames = ref('')
const loading = ref(true)
const error = ref('')

const lead = computed(() => articles.value[0])
const rest = computed(() => articles.value.slice(1, 7))

onMounted(async () => {
  try {
    // 1. Récupération des actualités générales
    const newsRes = await fetch('http://localhost:3000/api/news')
    if (!newsRes.ok) throw new Error('Impossible de charger le fil d\'actualité')

    const newsData = await newsRes.json()
    articles.value = newsData.articles || []

    // 2. Si connecté ET qu'il a des favoris
    if (isLoggedIn.value && user.value?.favoriteSports?.length > 0) {

      // Ce sont les titres sauvegardés en minuscules (ex: ['nfl', 'soccer'])
      const favTitles = user.value.favoriteSports

      // a. On récupère la liste complète des sports pour formater la phrase d'accueil avec les vraies majuscules
      const sportsRes = await fetch('http://localhost:3000/api/sports')
      if (sportsRes.ok) {
        const allSports = await sportsRes.json()

        // On croise les favoris de l'utilisateur avec la base de données (en utilisant 'title')
        const favSportsObjects = allSports.filter(s => favTitles.includes(s.title.toLowerCase()))

        // On extrait les 'title' avec leur vraie casse pour l'affichage (ex: "NFL, Soccer")
        userSportsNames.value = favSportsObjects.map(s => s.title).join(', ')
      } else {
        // Fallback de sécurité
        userSportsNames.value = favTitles.join(', ')
      }

      // b. Récupérer les flux RSS pour CHAQUE sport favori en parallèle
      const newsPromises = favTitles.map(title =>
        fetch(`http://localhost:3000/api/news/${title}`)
          .then(res => res.ok ? res.json() : { articles: [] }) // Sécurité anti-crash
          .catch(() => ({ articles: [] }))
      )

      const results = await Promise.all(newsPromises)

      // c. On regroupe tous les articles, on les trie par date
      const allFavArticles = results.flatMap(r => r.articles || [])

      allFavArticles.sort((a, b) => {
        return new Date(b.date) - new Date(a.date)
      })

      // On garde les 3 premiers pour la section "Your sports"
      forYou.value = allFavArticles.slice(0, 3)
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
          {{ userSportsNames || 'no sports yet' }}.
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
        <RouterLink class="btn btn--ghost" to="/sports">Browse by sport</RouterLink>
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
        <ArticleCard v-for="article in forYou" :key="article.link" :article="article" />
      </div>
    </section>

    <section class="wrap section">
      <p class="eyebrow rule">Latest</p>
      <div class="grid">
        <ArticleCard v-for="(article, i) in rest" :key="article.link" :article="article" :rank="i + 2" />
      </div>
    </section>
  </template>
</template>

<style scoped>
/* Le CSS reste exactement le même */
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