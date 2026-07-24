<script setup>
import { computed } from 'vue'
import ArticleVisual from './ArticleVisual.vue'
import { useSaved } from '@/stores/saved'

const props = defineProps({
  article: { type: Object, required: true },
  rank: { type: Number, default: null },
  featured: { type: Boolean, default: false },
})

const bib = computed(() => (props.rank === null ? null : String(props.rank).padStart(2, '0')))

// Le backend renvoie déjà une date formatée en 'fr-FR' (ex: "12/05/2026, 14:30:00")
// Si jamais vous changez le backend pour renvoyer un format standard ISO, 
// vous pourrez remettre Intl.DateTimeFormat ici.
const readableDate = computed(() => props.article.date)
</script>

<template>
  <article class="card" :class="{ 'card--featured': featured }">
    <!-- Remplacement de RouterLink par une balise <a> externe -->
    <a
      class="card__media"
      :href="article.link"
      target="_blank"
      rel="noopener noreferrer"
      tabindex="-1"
      aria-hidden="true"
    >
      <ArticleVisual
        :sport="article.sport || 'Sports'" 
        :src="article.image"
        :ratio="featured ? '2 / 1' : '16 / 10'"
      />
    </a>

    <div class="card__body">
      <p class="card__meta">
        <span v-if="bib" class="card__bib">{{ bib }}</span>
        <span>{{ readableDate }}</span>
        <!-- Affiché uniquement si votre backend venait à extraire cette donnée un jour -->
        <span v-if="article.readingTime">{{ article.readingTime }} min read</span>
      </p>

      <h3 class="card__title">
        <!-- Remplacement de RouterLink -->
        <a :href="article.link" target="_blank" rel="noopener noreferrer">
          {{ article.title }}
        </a>
      </h3>

      <!-- L'extrait n'est pas toujours dispo dans les flux RSS, on le masque s'il est vide -->
      <p v-if="article.excerpt" class="card__excerpt">{{ article.excerpt }}</p>

      <div class="card__actions">
        <a 
          class="btn btn--small" 
          :href="article.link" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Read on ESPN
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* Le CSS reste scrupuleusement identique */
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

/* On cible la balise <a> au lieu de router-link (qui est rendu comme un a de toute façon) */
.card__title a {
  background-size: 0% 3px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 0.25s ease;
  text-decoration: none; /* Ajout par sécurité pour enlever le soulignement par défaut */
  color: inherit;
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