<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import SportChips from '@/components/SportChips.vue'
import BaseField from '@/components/BaseField.vue'
import { useAuth } from '@/stores/auth'

const router = useRouter()
const { user, updateSports, updateProfile, deleteAccount, updatePassword } = useAuth()

const sports = ref([])
const selection = ref([...(user.value?.favoriteSports || [])])

const name = ref(user.value?.name || '')
const email = ref(user.value?.email || '')
const dob = ref(
  user.value?.date_of_birth
    ? new Date(user.value.date_of_birth).toISOString().split('T')[0]
    : ''
)

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const saving = ref(false)
const message = ref('')
const globalError = ref('')

const errors = reactive({
  name: '',
  email: '',
  dob: '',
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const changed = computed(() => {
  const sportsChanged = JSON.stringify([...selection.value].sort()) !== JSON.stringify([...(user.value?.favoriteSports || [])].sort())
  const infoChanged = name.value !== user.value?.name || email.value !== user.value?.email || dob.value !== (user.value?.date_of_birth ? new Date(user.value.date_of_birth).toISOString().split('T')[0] : '')
  const passwordChanged = currentPassword.value || newPassword.value || confirmPassword.value

  return sportsChanged || infoChanged || passwordChanged
})

async function save() {
  saving.value = true
  message.value = ''
  globalError.value = ''

  Object.keys(errors).forEach(key => errors[key] = '')
  let isValid = true

  if (!name.value.trim()) { errors.name = 'Le nom est requis'; isValid = false }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) { errors.email = 'Format d\'email invalide'; isValid = false }

  if (!dob.value) { errors.dob = 'La date de naissance est requise'; isValid = false }

  if (newPassword.value || currentPassword.value) {
    if (!currentPassword.value) { errors.currentPassword = 'Current password neded'; isValid = false }
    if (newPassword.value.length < 8) { errors.newPassword = '8 caracters minimum'; isValid = false }
    if (newPassword.value !== confirmPassword.value) { errors.confirmPassword = 'Passwords don\'t match'; isValid = false }
  }

  if (!isValid) {
    saving.value = false
    globalError.value = 'Correct error in form.'
    return
  }

  try {
    await updateProfile({ name: name.value, email: email.value, date_of_birth: dob.value })

    await updateSports(selection.value)

    if (newPassword.value) {
      await updatePassword(currentPassword.value, newPassword.value)
      currentPassword.value = ''
      newPassword.value = ''
      confirmPassword.value = ''
    }

    message.value = 'Account updated.'
  } catch (e) {
    globalError.value = e.message || 'Error while saving.'
  } finally {
    saving.value = false
  }
}

async function handleDelete() {
  try {
    await deleteAccount()
    router.push('/')
  } catch (e) {
    globalError.value = "Couldn't delete account."
  }
}

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/sports')
    if (res.ok) sports.value = await res.json()
  } catch (err) {
    console.error('Failed to load sports', err)
  }
})
</script>

<template>
  <div class="wrap page">
    <header class="head">
      <p class="eyebrow">Member area</p>
      <h1 class="title">{{ user?.name }}</h1>
    </header>

    <p v-if="message" class="ok">{{ message }}</p>
    <p v-if="globalError" class="alert">{{ globalError }}</p>

    <section class="block">
      <h2 class="block__title">Personal Info</h2>
      <div class="form-container">
        <div class="duo">
          <BaseField v-model="name" label="Full name" autocomplete="name" :error="errors.name" />
          <BaseField v-model="email" label="Email" type="email" autocomplete="email" :error="errors.email" />
        </div>
        <div class="duo" style="margin-top: 24px;">
          <BaseField v-model="dob" label="Date of birth" type="date" autocomplete="bday" :error="errors.dob" />
        </div>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">Change Password</h2>
      <p class="block__intro">Keep empty if you don't want to change your password.</p>
      <div class="form-container">
        <BaseField v-model="currentPassword" label="Current password" type="password" :error="errors.currentPassword"
          style="margin-bottom: 24px;" />
        <div class="duo">
          <BaseField v-model="newPassword" label="New password" type="password" hint="8 characters minimum"
            :error="errors.newPassword" />
          <BaseField v-model="confirmPassword" label="Confirm new password" type="password"
            :error="errors.confirmPassword" />
        </div>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">Favourite sports</h2>
      <SportChips v-model="selection" :sports="sports" label="Favourite sports" />
    </section>

    <div class="actions">
      <button class="btn" :disabled="!changed || saving" @click="save">
        {{ saving ? 'Saving…' : 'Save changes' }}
      </button>
      <RouterLink class="btn btn--ghost" to="/">Explore the news</RouterLink>
      <button class="btn btn--ghost btn--danger" @click="handleDelete">
        Delete Account
      </button>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 68px;
  padding-bottom: 80px;
}

.title {
  font-size: clamp(2.4rem, 7vw, 4rem);
  margin: 10px 0 44px;
}

.block {
  margin-bottom: 56px;
}

.block__title {
  font-size: 1.7rem;
  padding-bottom: 12px;
  margin-bottom: 24px;
  border-bottom: 3px solid var(--ink);
}

.block__intro {
  color: var(--ink-soft);
  margin-bottom: 22px;
  max-width: 54ch;
}

.form-container {
  max-width: 600px;
}

.duo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 20px;
  padding-top: 24px;
  border-top: 1px solid var(--rule);
}

.btn--danger {
  color: red;
  border-color: red;
  margin-left: auto;
}

.btn--danger:hover {
  background: red;
  color: white;
}

.ok {
  margin-bottom: 24px;
  padding: 16px;
  background-color: rgba(0, 200, 100, 0.1);
  color: var(--azure);
  font-weight: 600;
  border-left: 4px solid var(--azure);
}

.alert {
  margin-bottom: 24px;
  padding: 16px;
  background-color: rgba(255, 0, 0, 0.05);
  color: red;
  font-weight: 600;
  border-left: 4px solid red;
}

@media (max-width: 560px) {
  .duo {
    grid-template-columns: 1fr;
  }

  .btn--danger {
    margin-left: 0;
  }
}
</style>