<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseField from '@/components/BaseField.vue'
import SportChips from '@/components/SportChips.vue'
import { fetchSports } from '@/services/api'
import { useAuth } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const { login, register } = useAuth()

/* One page, two modes. The URL keeps the mode: /auth?mode=register */
const mode = ref(route.query.mode === 'register' ? 'register' : 'login')
const isRegister = computed(() => mode.value === 'register')

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const favoriteSports = ref([])
const sports = ref([])

const errors = ref({})
const formError = ref('')
const sending = ref(false)

onMounted(async () => {
  sports.value = await fetchSports()
})

watch(mode, (value) => {
  errors.value = {}
  formError.value = ''
  router.replace({ query: { ...route.query, mode: value } })
})

function validate() {
  const e = {}
  if (!/^\S+@\S+\.\S+$/.test(email.value)) e.email = 'That email address is not valid.'
  if (isRegister.value) {
    if (!firstName.value.trim()) e.firstName = 'Enter your first name.'
    if (!lastName.value.trim()) e.lastName = 'Enter your last name.'
    if (password.value.length < 8) e.password = 'Use at least 8 characters.'
  } else if (password.value.length < 6) {
    e.password = 'Password is too short.'
  }
  errors.value = e
  return Object.keys(e).length === 0
}

async function submit() {
  formError.value = ''
  if (!validate()) return

  sending.value = true
  try {
    if (isRegister.value) {
      await register({
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        password: password.value,
        favoriteSports: favoriteSports.value,
      })
    } else {
      await login({ email: email.value, password: password.value })
    }
    router.push(route.query.next || { name: 'profile' })
  } catch (e) {
    formError.value = e.message
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="wrap page">
    <div class="panel">
      <p class="eyebrow">Member area</p>

      <div class="switch" role="tablist">
        <button
          role="tab"
          :aria-selected="!isRegister"
          :class="{ 'switch--on': !isRegister }"
          @click="mode = 'login'"
        >
          Log in
        </button>
        <button
          role="tab"
          :aria-selected="isRegister"
          :class="{ 'switch--on': isRegister }"
          @click="mode = 'register'"
        >
          Sign up
        </button>
      </div>

      <h1 class="title">
        {{ isRegister ? 'Join the club' : 'Good to see you' }}
      </h1>

      <form class="form" @submit.prevent="submit">
        <p v-if="formError" class="alert">{{ formError }}</p>

        <div v-if="isRegister" class="duo">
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
          :autocomplete="isRegister ? 'new-password' : 'current-password'"
          :hint="isRegister ? 'At least 8 characters.' : ''"
          :error="errors.password"
        />

        <fieldset v-if="isRegister" class="sports">
          <legend class="eyebrow">Favourite sports — change these any time</legend>
          <SportChips v-model="favoriteSports" :sports="sports" label="Favourite sports" />
        </fieldset>

        <button class="btn" type="submit" :disabled="sending">
          <template v-if="sending">Sending…</template>
          <template v-else>{{ isRegister ? 'Create account' : 'Log in' }}</template>
        </button>
      </form>
    </div>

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