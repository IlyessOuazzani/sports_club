<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import SportChips from '@/components/SportChips.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { fetchSports, fetchArticlesByIds } from '@/services/api'
import { useAuth } from '@/stores/auth'
import { useSaved } from '@/stores/saved'

const { user, updateSports } = useAuth()
const { savedIds, count } = useSaved()

const sports = ref([])
const selection = ref([...(user.value?.favoriteSports || [])])
const savedArticles = ref([])

const saving = ref(false)
const message = ref('')
const error = ref('')

const changed = computed(
  () =>
    JSON.stringify([...selection.value].sort()) !==
    JSON.stringify([...(user.value?.favoriteSports || [])].sort()),
)

const memberSince = computed(() =>
  user.value?.memberSince
    ? new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(
        new Date(user.value.memberSince),
      )
    : '—',
)

async function loadSaved() {
  savedArticles.value = await fetchArticlesByIds(savedIds.value)
}

async function save() {
  saving.value = true
  message.value = ''
  error.value = ''
  try {
    await updateSports(selection.value)
    message.value = 'Favourite sports saved.'
  } catch (e) {
    error.value = e.message
  } finally {
    saving.value = false
  }
}

watch(savedIds, loadSaved)

onMounted(async () => {
  sports.value = await fetchSports()
  loadSaved()
})
</script>

<template>
  <div class="wrap page">
    <header class="head">
      <p class="eyebrow">Member area</p>
      <h1 class="title">{{ user.firstName }} {{ user.lastName }}</h1>
    </header>

    <dl class="facts">
      <div>
        <dt class="eyebrow">Email</dt>
        <dd>{{ user.email }}</dd>
      </div>
      <div>
        <dt class="eyebrow">Member since</dt>
        <dd>{{ memberSince }}</dd>
      </div>
      <div>
        <dt class="eyebrow">Sports followed</dt>
        <dd>{{ user.favoriteSports?.length || 0 }}</dd>
      </div>
      <div>
        <dt class="eyebrow">Saved articles</dt>
        <dd>{{ count }}</dd>
      </div>
    </dl>

    <section class="block">
      <h2 class="block__title">Favourite sports</h2>
      <p class="block__intro">These sections feed the “Your sports” row on the home page.</p>

      <SportChips v-model="selection" :sports="sports" label="Favourite sports" />

      <div class="actions">
        <button class="btn" :disabled="!changed || saving" @click="save">
          {{ saving ? 'Saving…' : 'Save changes' }}
        </button>
        <RouterLink class="btn btn--ghost" to="/explore">Explore the news</RouterLink>
      </div>

      <p v-if="message" class="ok">{{ message }}</p>
      <p v-if="error" class="alert">{{ error }}</p>
    </section>

    <section class="block">
      <h2 class="block__title">Saved articles</h2>

      <div v-if="savedArticles.length" class="grid">
        <ArticleCard v-for="article in savedArticles" :key="article.id" :article="article" />
      </div>

      <div v-else class="empty">
        <p class="empty__title">Nothing saved yet.</p>
        <p class="empty__hint">
          The “Save” button on any card or article keeps the story here for later.
        </p>
        <RouterLink class="btn btn--ghost" to="/">Browse the feed</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page {
  padding-top: 68px;
}

.title {
  font-size: clamp(2.4rem, 7vw, 4rem);
  margin: 10px 0 44px;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 28px;
  margin: 0 0 60px;
  padding-bottom: 26px;
  border-bottom: 1px solid var(--rule);
}

.facts dd {
  margin: 6px 0 0;
  font-size: 1.05rem;
}

.block {
  margin-bottom: 72px;
}

.block__title {
  font-size: 1.7rem;
  padding-bottom: 12px;
  margin-bottom: 16px;
  border-bottom: 3px solid var(--ink);
}

.block__intro {
  color: var(--ink-soft);
  margin-bottom: 22px;
  max-width: 54ch;
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 30px;
}

.ok {
  margin-top: 18px;
  font-family: var(--data);
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--azure);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 40px 30px;
  margin-top: 28px;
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
  margin: 8px 0 22px;
  max-width: 46ch;
}
</style>