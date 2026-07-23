<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ArticleCard from '@/components/ArticleCard.vue'
import SportChips from '@/components/SportChips.vue'
import { fetchArticles, fetchSports } from '@/services/api'

const route = useRoute()
const router = useRouter()

const asArray = (v) => (Array.isArray(v) ? v : v ? [v] : [])

const sports = ref([])
const selectedSports = ref(asArray(route.query.sport))
const keywords = ref(route.query.q || '')
const sort = ref(route.query.sort || 'recent')

const results = ref([])
const loading = ref(true)
const error = ref('')

async function search() {
  loading.value = true
  error.value = ''
  try {
    results.value = await fetchArticles({
      sports: selectedSports.value,
      keywords: keywords.value,
      sort: sort.value,
    })
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

/* The URL carries the state, so a filtered view can be shared and survives a reload. */
function syncUrl() {
  router.replace({
    query: {
      ...(selectedSports.value.length ? { sport: selectedSports.value } : {}),
      ...(keywords.value ? { q: keywords.value } : {}),
      ...(sort.value !== 'recent' ? { sort: sort.value } : {}),
    },
  })
}

let timer
watch(keywords, () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    syncUrl()
    search()
  }, 250)
})

watch([selectedSports, sort], () => {
  syncUrl()
  search()
})

function reset() {
  selectedSports.value = []
  keywords.value = ''
  sort.value = 'recent'
}

onMounted(async () => {
  sports.value = await fetchSports()
  search()
})
</script>

<template>
  <div class="wrap page">
    <p class="eyebrow">Search</p>
    <h1 class="title">Explore</h1>

    <div class="controls">
      <label class="search">
        <span class="sr-only">Search the news</span>
        <input
          v-model="keywords"
          type="search"
          placeholder="Headline, keyword, tournament…"
          autocomplete="off"
        />
      </label>

      <label class="sort">
        <span class="eyebrow">Sort</span>
        <select v-model="sort">
          <option value="recent">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </label>
    </div>

    <SportChips v-model="selectedSports" :sports="sports" label="Filter by sport" />

    <div class="summary">
      <p class="eyebrow">
        {{ loading ? 'Searching…' : `${results.length} article${results.length > 1 ? 's' : ''}` }}
        <template v-if="selectedSports.length"> · {{ selectedSports.join(', ') }}</template>
      </p>
      <button
        v-if="selectedSports.length || keywords || sort !== 'recent'"
        class="reset"
        @click="reset"
      >
        Clear all
      </button>
    </div>

    <p v-if="error" class="alert">{{ error }}</p>

    <div v-else-if="results.length" class="grid">
      <ArticleCard v-for="article in results" :key="article.id" :article="article" />
    </div>

    <div v-else-if="!loading" class="empty">
      <p class="empty__title">Nothing matches that search.</p>
      <p class="empty__hint">Drop a filter, or try another keyword.</p>
      <button class="btn btn--ghost" @click="reset">See all news</button>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 68px;
}

.title {
  font-size: clamp(2.6rem, 8vw, 4.5rem);
  margin: 10px 0 36px;
}

.controls {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  align-items: flex-end;
  margin-bottom: 26px;
}

.search {
  flex: 1 1 320px;
}

.search input {
  width: 100%;
  border: 0;
  border-bottom: 2px solid var(--ink);
  background: transparent;
  padding: 12px 2px;
  font-size: 1.25rem;
  font-family: var(--body);
  border-radius: 0;
}

.search input:focus {
  outline: none;
  border-color: var(--azure);
}

.sort {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sort select {
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  padding: 9px 16px;
  font-family: var(--data);
  font-size: 0.8rem;
}

.summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin: 30px 0 34px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--rule);
}

.reset {
  border: 0;
  background: none;
  cursor: pointer;
  font-family: var(--data);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--brick);
  border-bottom: 2px solid transparent;
}

.reset:hover {
  border-color: var(--brick);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 44px 32px;
}

.empty {
  padding: 70px 0;
  text-align: center;
}

.empty__title {
  font-family: var(--display);
  font-size: 1.6rem;
  text-transform: uppercase;
}

.empty__hint {
  color: var(--ink-soft);
  margin: 10px 0 24px;
}
</style>