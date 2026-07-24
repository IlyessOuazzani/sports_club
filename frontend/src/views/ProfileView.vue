<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import SportChips from '@/components/SportChips.vue'
import ArticleCard from '@/components/ArticleCard.vue'

// Assurez-vous d'importer vos stores correctement
import { useAuth } from '@/stores/auth'
import { useSaved } from '@/stores/saved'

// On utilise fetch direct pour les sports, ou votre api.js si vous l'avez mis à jour
// import { fetchSports } from '@/services/api' 

const { user, updateSports } = useAuth()

// Note : Puisque les articles RSS n'ont pas d'ID récupérable par API, 
// votre store useSaved doit désormais stocker les objets articles complets.
const { savedArticles: storedSavedArticles, count } = useSaved()

const sports = ref([])
// On extrait juste les IDs ou les slugs des sports favoris pour le composant SportChips
const selection = ref([...(user.value?.favoriteSports || [])])
const savedArticles = ref([])

const saving = ref(false)
const message = ref('')
const error = ref('')

// Vérifie si la sélection a changé pour activer/désactiver le bouton "Save"
const changed = computed(
  () =>
    JSON.stringify([...selection.value].sort()) !==
    JSON.stringify([...(user.value?.favoriteSports || [])].sort()),
)

// On remplace "Member Since" par la "Date of Birth" issue de notre BDD
const dateOfBirth = computed(() =>
  user.value?.date_of_birth
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(user.value.date_of_birth),
      )
    : '—',
)

function loadSaved() {
  // On récupère directement les articles depuis le store au lieu de refaire un appel API
  savedArticles.value = storedSavedArticles.value || []
}

async function save() {
  saving.value = true
  message.value = ''
  error.value = ''
  try {
    // La méthode updateSports dans votre store devra faire un POST/DELETE sur /api/favorites
    await updateSports(selection.value)
    message.value = 'Favourite sports saved.'
  } catch (e) {
    error.value = e.message || 'Error saving sports'
  } finally {
    saving.value = false
  }
}

// On surveille les changements dans le store pour mettre à jour la liste affichée
watch(storedSavedArticles, loadSaved, { deep: true })

onMounted(async () => {
  try {
    // Remplacement de fetchSports() par notre API Express
    const res = await fetch('http://localhost:3000/api/sports')
    if (res.ok) {
      sports.value = await res.json()
    }
  } catch (err) {
    console.error('Failed to load sports', err)
  }
  
  loadSaved()
})
</script>

<template>
  <div class="wrap page">
    <header class="head">
      <p class="eyebrow">Member area</p>
      <!-- Utilisation de user.name au lieu de firstName/lastName -->
      <h1 class="title">{{ user?.name }}</h1>
    </header>

    <dl class="facts">
      <div>
        <dt class="eyebrow">Email</dt>
        <dd>{{ user?.email }}</dd>
      </div>
      <div>
        <!-- Remplacement par Date of Birth -->
        <dt class="eyebrow">Date of birth</dt>
        <dd>{{ dateOfBirth }}</dd>
      </div>
      <div>
        <dt class="eyebrow">Sports followed</dt>
        <dd>{{ user?.favoriteSports?.length || 0 }}</dd>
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
        <RouterLink class="btn btn--ghost" to="/">Explore the news</RouterLink>
      </div>

      <p v-if="message" class="ok">{{ message }}</p>
      <p v-if="error" class="alert">{{ error }}</p>
    </section>
  </div>
</template>

<style scoped>
/* Le CSS reste inchangé, il s'applique parfaitement */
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