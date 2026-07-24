<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
// Assurez-vous que les chemins vers vos composants sont corrects
import BaseField from '@/components/BaseField.vue'
import SportChips from '@/components/SportChips.vue'

const router = useRouter()

// État global
const mode = ref('login') // 'login' ou 'register'
const sending = ref(false)
const formError = ref('')

// Données du formulaire
const firstName = ref('')
const lastName = ref('')
const dateOfBirth = ref('')
const email = ref('')
const password = ref('')
const favoriteSports = ref([])
const sports = ref([]) // Pour afficher les choix de sports

// Erreurs de validation
const errors = reactive({
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  password: ''
})

// Récupération des sports au chargement pour les "SportChips"
onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/sports')
    if (res.ok) {
      sports.value = await res.json()
    }
  } catch (err) {
    console.error('Impossible de charger les sports', err)
  }
})

const submit = async () => {
  // 1. Réinitialisation des erreurs
  formError.value = ''
  Object.keys(errors).forEach(key => (errors[key] = ''))

  // 2. Validation basique côté front-end
  let isValid = true
  if (!email.value) { errors.email = 'Email requis'; isValid = false }
  if (!password.value) { errors.password = 'Mot de passe requis'; isValid = false }
  
  if (mode.value === 'register') {
    if (!firstName.value) { errors.firstName = 'Prénom requis'; isValid = false }
    if (!lastName.value) { errors.lastName = 'Nom requis'; isValid = false }
    if (!dateOfBirth.value) { errors.dateOfBirth = 'Date de naissance requise'; isValid = false }
    if (password.value.length < 8) { errors.password = '8 caractères minimum'; isValid = false }
  }

  if (!isValid) return

  // 3. Préparation de la requête
  sending.value = true
  const url = mode.value === 'register' 
    ? 'http://localhost:3000/api/register' 
    : 'http://localhost:3000/api/login'

  const payload = mode.value === 'register'
    ? {
        name: `${firstName.value} ${lastName.value}`.trim(),
        email: email.value,
        password: password.value,
        date_of_birth: dateOfBirth.value
      }
    : {
        email: email.value,
        password: password.value
      }

  try {
    // 4. Appel à l'API
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (!response.ok) {
      formError.value = data.message || 'Une erreur est survenue.'
      return
    }

    // 5. Gestion du succès
    if (mode.value === 'login') {
      // Sauvegarde du token et des infos utilisateur dans le navigateur
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      
      // Redirection vers l'accueil
      router.push('/') 
    } else {
      // Inscription réussie : on bascule sur la connexion
      formError.value = 'Inscription réussie ! Veuillez vous connecter.'
      mode.value = 'login'
      password.value = '' // On vide le mot de passe par sécurité
      // Note: Vous pourriez aussi faire un appel API ici pour enregistrer `favoriteSports`
    }
  } catch (error) {
    console.error('Erreur API:', error)
    formError.value = 'Erreur réseau. Vérifiez votre connexion.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="wrap page">
    <div class="panel">
      <p class="eyebrow">Member area</p>

      <!-- Boutons pour basculer entre Connexion et Inscription -->
      <div class="switch" role="tablist">
        <button
          role="tab"
          :aria-selected="mode === 'login'"
          :class="{ 'switch--on': mode === 'login' }"
          @click="mode = 'login'"
        >
          Log in
        </button>
        <button
          role="tab"
          :aria-selected="mode === 'register'"
          :class="{ 'switch--on': mode === 'register' }"
          @click="mode = 'register'"
        >
          Sign up
        </button>
      </div>

      <h1 class="title">
        {{ mode === 'register' ? 'Join the club' : 'Good to see you' }}
      </h1>

      <!-- Formulaire -->
      <form class="form" @submit.prevent="submit">
        <p v-if="formError" class="alert">{{ formError }}</p>

        <!-- Champs spécifiques à l'inscription -->
        <div v-if="mode === 'register'" class="duo">
          <BaseField
            v-model="firstName"
            label="First name"
            autocomplete="given-name"
            :error="errors.firstName"
          />
          <BaseField
            v-model="lastName"
            label="Last name"
            autocomplete="family-name"
            :error="errors.lastName"
          />
        </div>

        <BaseField
          v-if="mode === 'register'"
          v-model="dateOfBirth"
          label="Date of birth"
          type="date"
          autocomplete="bday"
          :error="errors.dateOfBirth"
        />

        <!-- Champs communs (Email & Mot de passe) -->
        <BaseField
          v-model="email"
          label="Email"
          type="email"
          autocomplete="email"
          :error="errors.email"
        />

        <BaseField
          v-model="password"
          label="Password"
          type="password"
          :autocomplete="mode === 'register' ? 'new-password' : 'current-password'"
          :hint="mode === 'register' ? 'At least 8 characters.' : ''"
          :error="errors.password"
        />

        <!-- Sélection des sports (Inscription uniquement) -->
        <fieldset v-if="mode === 'register'" class="sports">
          <legend class="eyebrow">Favourite sports — change these any time</legend>
          <SportChips v-model="favoriteSports" :sports="sports" label="Favourite sports" />
        </fieldset>

        <!-- Bouton de soumission -->
        <button class="btn" type="submit" :disabled="sending">
          <template v-if="sending">Sending…</template>
          <template v-else>{{ mode === 'register' ? 'Create account' : 'Log in' }}</template>
        </button>
      </form>
    </div>

    <!-- Panneau latéral informatif -->
    <aside class="side" aria-hidden="true">
      <span class="side__number">01</span>
      <p class="side__text">
        The news feed is open to everyone.<br />
        An account filters it, saves articles and opens comments.
      </p>
    </aside>
  </div>
</template>

<style scoped>
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 64px;
  padding-top: 68px;
  align-items: start;
}

.panel {
  max-width: 460px;
}

.switch {
  display: inline-flex;
  gap: 4px;
  margin: 16px 0 26px;
  padding: 4px;
  border: 1px solid var(--rule);
  border-radius: 999px;
}

.switch button {
  border: 0;
  background: transparent;
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--ink-soft);
  cursor: pointer;
}

.switch--on {
  background: var(--ink);
  color: var(--chalk);
}

.title {
  font-size: clamp(2.2rem, 5.5vw, 3.2rem);
  margin-bottom: 34px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 26px;
  align-items: flex-start;
}

.form > *:not(.btn) {
  width: 100%;
}

.duo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.sports {
  border: 0;
  border-top: 1px solid var(--rule);
  padding: 22px 0 0;
  margin: 0;
}

.sports legend {
  padding: 0;
  margin-bottom: 14px;
}

.side {
  border-top: 3px solid var(--ink);
  padding-top: 18px;
}

.side__number {
  font-family: var(--display);
  font-size: 4rem;
  line-height: 1;
  color: var(--chalk-deep);
}

.side__text {
  font-family: var(--data);
  font-size: 0.76rem;
  line-height: 1.8;
  color: var(--ink-soft);
}

/* Utilitaires basiques si vous ne les avez pas globalement */
.alert {
  color: red;
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 860px) {
  .page {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .side {
    display: none;
  }
}

@media (max-width: 560px) {
  .duo {
    grid-template-columns: 1fr;
  }
}
</style>