<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import ArticleCard from '@/components/ArticleCard.vue'
import { useAuth } from '@/stores/auth'

const { user, isLoggedIn } = useAuth()

const articles = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  // Si l'utilisateur n'a pas de favoris, on arrête le chargement
  if (!user.value?.favoriteSports?.length) {
    loading.value = false
    return
  }
  
  try {
    const favTitles = user.value.favoriteSports 

    // On récupère les flux RSS pour CHAQUE sport favori en parallèle
    const newsPromises = favTitles.map(title => 
      fetch(`http://localhost:3000/api/news/${title}`)
        .then(res => res.ok ? res.json() : { articles: [] })
        .catch(() => ({ articles: [] }))
    )
    
    const results = await Promise.all(newsPromises)
    
    // On regroupe tous les articles
    const allFavArticles = results.flatMap(r => r.articles || [])
    
    // On les trie du plus récent au plus ancien
    allFavArticles.sort((a, b) => new Date(b.date) - new Date(a.date))

    articles.value = allFavArticles
  } catch (e) {
    error.value = 'Erreur lors du chargement de votre fil d\'actualité.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="wrap page">
    <header class="header">
      <p class="eyebrow">Personalized feed</p>
      <h1 class="title">My Sports</h1>
    </header>

    <p v-if="error" class="alert">{{ error }}</p>
    <p v-else-if="loading" class="state">Loading your feed…</p>

    <!-- Cas où l'utilisateur n'a pas encore choisi de favoris -->
    <div v-else-if="!user?.favoriteSports?.length" class="empty">
      <p class="empty__title">Your feed is empty.</p>
      <p class="empty__hint">Go to your profile to select your favorite sports.</p>
      <RouterLink class="btn" to="/profile">Edit my profile</RouterLink>
    </div>

    <!-- Cas où il y a des articles -->
    <div v-else class="grid">
      <ArticleCard 
        v-for="article in articles" 
        :key="article.link" 
        :article="article" 
      />
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 60px 0 100px;
}

.header {
  margin-bottom: 56px;
  border-bottom: 3px solid var(--ink);
  padding-bottom: 24px;
}

.title {
  font-size: clamp(2.4rem, 7vw, 4rem);
  margin-top: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 44px 32px;
}

.state {
  padding: 70px 0;
  font-family: var(--data);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.alert {
  color: red;
  padding: 20px 0;
}

.empty {
  padding: 46px 0;
}

.empty__title {
  font-family: var(--display);
  font-size: 1.4rem;
  text-transform: uppercase;
}

.empty__hint {
  color: var(--ink-soft);
  margin: 8px 0 24px;
}
</style>