<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ArticleVisual from './ArticleVisual.vue'
import { useSaved } from '@/stores/saved'

const props = defineProps({
  article: { type: Object, required: true },
  rank: { type: Number, default: null },
  featured: { type: Boolean, default: false },
})

const { isSaved, toggle } = useSaved()

const bib = computed(() => (props.rank === null ? null : String(props.rank).padStart(2, '0')))

const readableDate = computed(() =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' }).format(
    new Date(props.article.date),
  ),
)
</script>

<template>
  <article class="card" :class="{ 'card--featured': featured }">
    <RouterLink
      class="card__media"
      :to="{ name: 'article', params: { id: article.id } }"
      tabindex="-1"
      aria-hidden="true"
    >
      <ArticleVisual
        :sport="article.sport"
        :src="article.image"
        :ratio="featured ? '2 / 1' : '16 / 10'"
      />
    </RouterLink>

    <div class="card__body">
      <p class="card__meta">
        <span v-if="bib" class="card__bib">{{ bib }}</span>
        <span>{{ readableDate }}</span>
        <span>{{ article.readingTime }} min read</span>
      </p>

      <h3 class="card__title">
        <RouterLink :to="{ name: 'article', params: { id: article.id } }">
          {{ article.title }}
        </RouterLink>
      </h3>

      <p class="card__excerpt">{{ article.excerpt }}</p>

      <div class="card__actions">
        <RouterLink class="btn btn--small" :to="{ name: 'article', params: { id: article.id } }">
          Read more
        </RouterLink>

        <button
          class="save"
          :class="{ 'save--on': isSaved(article.id) }"
          :aria-pressed="isSaved(article.id)"
          @click="toggle(article.id)"
        >
          {{ isSaved(article.id) ? 'Saved' : 'Save' }}
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card__media {
  display: block;
}

.card__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-family: var(--data);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.card__bib {
  background: var(--ink);
  color: var(--lemon);
  padding: 2px 7px;
  border-radius: var(--radius);
  font-weight: 700;
}

.card__title {
  font-size: 1.35rem;
  margin: 10px 0 8px;
}

.card__title a {
  background-image: linear-gradient(var(--azure), var(--azure));
  background-size: 0% 3px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 0.25s ease;
}

.card__title a:hover {
  background-size: 100% 3px;
  color: var(--azure);
}

.card__excerpt {
  color: var(--ink-soft);
  font-size: 0.96rem;
}

.card__actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.save {
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  font-family: var(--data);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  border-bottom: 2px solid transparent;
}

.save:hover {
  color: var(--ink);
  border-color: var(--rule);
}

.save--on {
  color: var(--ink);
  border-color: var(--lemon);
}

/* Lead story: wide image, text column alongside */
.card--featured {
  border-top: 3px solid var(--ink);
  padding-top: 24px;
}

.card--featured .card__title {
  font-size: clamp(2rem, 5vw, 3.2rem);
}

.card--featured .card__excerpt {
  font-size: 1.1rem;
  color: var(--ink);
  max-width: 60ch;
}

@media (min-width: 880px) {
  .card--featured {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 40px;
    align-items: center;
  }
}
</style>