<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import ArticleVisual from '@/components/ArticleVisual.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import CommentSection from '@/components/CommentSection.vue'
import { fetchArticle, fetchArticles } from '@/services/api'
import { useSaved } from '@/stores/saved'

const route = useRoute()
const { isSaved, toggle } = useSaved()

const article = ref(null)
const related = ref([])
const loading = ref(true)
const error = ref('')

const paragraphs = computed(() => (article.value?.body || '').split('\n\n'))

const readableDate = computed(() =>
  article.value
    ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeStyle: 'short' }).format(
        new Date(article.value.date),
      )
    : '',
)

async function load(id) {
  loading.value = true
  error.value = ''
  related.value = []
  try {
    article.value = await fetchArticle(id)
    const sameSport = await fetchArticles({ sports: [article.value.sport], limit: 4 })
    related.value = sameSport.filter((a) => a.id !== article.value.id).slice(0, 3)
  } catch (e) {
    error.value = e.message
    article.value = null
  } finally {
    loading.value = false
  }
}

watch(() => route.params.id, load, { immediate: true })
</script>

<template>
  <div class="wrap page">
    <RouterLink class="back" to="/">← Back to the feed</RouterLink>

    <p v-if="error" class="alert">{{ error }}</p>
    <p v-else-if="loading" class="state">Loading the article…</p>

    <template v-else-if="article">
      <header class="head">
        <p class="meta">
          <span class="meta__sport">{{ article.sport }}</span>
          <span>{{ readableDate }}</span>
          <span>{{ article.readingTime }} min read</span>
        </p>
        <h1 class="title">{{ article.title }}</h1>
        <p class="excerpt">{{ article.excerpt }}</p>
      </header>

      <ArticleVisual
        class="cover"
        :sport="article.sport"
        :src="article.image"
        :alt="article.title"
        ratio="21 / 9"
      />

      <div class="layout">
        <aside class="rail">
          <button
            class="save"
            :class="{ 'save--on': isSaved(article.id) }"
            :aria-pressed="isSaved(article.id)"
            @click="toggle(article.id)"
          >
            {{ isSaved(article.id) ? '★ Saved' : '☆ Save' }}
          </button>
          <ul class="tags">
            <li v-for="tag in article.tags" :key="tag">#{{ tag }}</li>
          </ul>
        </aside>

        <div class="content">
          <p v-for="(paragraph, i) in paragraphs" :key="i">{{ paragraph }}</p>
          <p class="byline">{{ article.author }}</p>
        </div>
      </div>

      <CommentSection :article-id="article.id" />

      <section v-if="related.length" class="related">
        <p class="eyebrow rule">More {{ article.sport.toLowerCase() }}</p>
        <div class="grid">
          <ArticleCard v-for="item in related" :key="item.id" :article="item" />
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.page {
  max-width: 900px;
  padding-top: 44px;
}

.back {
  font-family: var(--data);
  font-size: 0.76rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.back:hover {
  color: var(--azure);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 40px 0 14px;
  font-family: var(--data);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.meta__sport {
  color: var(--ink);
  border-bottom: 3px solid var(--lemon);
}

.title {
  font-size: clamp(2.2rem, 6.5vw, 4rem);
}

.excerpt {
  font-size: 1.2rem;
  line-height: 1.5;
  margin: 20px 0 32px;
  max-width: 60ch;
}

.cover {
  margin-bottom: 44px;
}

.layout {
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}

.rail {
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.save {
  border: 2px solid var(--ink);
  background: transparent;
  border-radius: 999px;
  padding: 9px 14px;
  font-family: var(--data);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
}

.save--on {
  background: var(--ink);
  color: var(--lemon);
}

.tags {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-family: var(--data);
  font-size: 0.72rem;
  color: var(--ink-soft);
}

.content p {
  font-size: 1.08rem;
  margin-bottom: 22px;
}

.content p:first-child::first-letter {
  font-family: var(--display);
  font-size: 3.4rem;
  float: left;
  line-height: 0.8;
  padding: 6px 12px 0 0;
  color: var(--azure);
}

.byline {
  font-family: var(--data);
  font-size: 0.76rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  border-top: 1px solid var(--rule);
  padding-top: 18px;
}

.related {
  margin-top: 76px;
}

.rule {
  padding-bottom: 12px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--rule);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 36px 28px;
}

.state {
  padding: 70px 0;
  font-family: var(--data);
  font-size: 0.85rem;
  text-transform: uppercase;
  color: var(--ink-soft);
}

@media (max-width: 760px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .rail {
    position: static;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
  }
}
</style>