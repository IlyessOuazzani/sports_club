<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import ArticleCard from '@/components/ArticleCard.vue'

const route = useRoute()

const articles = ref([])
const sportTitle = ref('')
const loading = ref(true)
const error = ref('')

const fetchSportData = async () => {
    loading.value = true
    error.value = ''
    articles.value = []

    // On récupère le "title" directement depuis l'URL (ex: 'NBA', 'Soccer')
    const title = route.params.title

    // On l'utilise pour l'affichage dans le <h1>
    sportTitle.value = title
    console.log(title);
    try {
        // Appel à l'API d'actualités. 
        // On met en minuscules (toLowerCase) pour correspondre aux clés du backend si besoin.
        const newsRes = await fetch(`http://localhost:3000/api/news/${title}`)

        if (!newsRes.ok) {
            throw new Error('Impossible de charger les actualités pour ce sport.')
        }

        const newsData = await newsRes.json()
        articles.value = newsData.articles || []

    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}

// On charge les données quand la page s'ouvre
onMounted(fetchSportData)

// On surveille les changements d'URL si l'utilisateur navigue d'un sport à l'autre
watch(() => route.params.title, fetchSportData)
</script>

<template>
    <div class="wrap page">
        <header class="header">
            <p class="eyebrow">
                <!-- Lien pour retourner à la liste des sports -->
                <RouterLink to="/sports" class="back-link">← All sports</RouterLink>
            </p>
            <h1 class="title">{{ sportTitle }} News</h1>
        </header>

        <!-- Gestion des états -->
        <p v-if="error" class="alert">{{ error }}</p>
        <p v-else-if="loading" class="state">Loading the feed…</p>

        <div v-else-if="articles.length === 0" class="empty">
            <p class="empty__title">No news found.</p>
            <p class="empty__hint">There are currently no recent articles for this sport.</p>
        </div>

        <!-- Affichage des articles -->
        <div v-else class="grid">
            <ArticleCard v-for="article in articles" :key="article.link" :article="article" />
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

.back-link {
    text-decoration: none;
    color: var(--ink-soft);
    transition: color 0.2s;
}

.back-link:hover {
    color: var(--ink);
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
    margin-top: 8px;
}
</style>