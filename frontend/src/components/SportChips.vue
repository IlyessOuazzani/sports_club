<script setup>
defineProps({
  sports: { type: Array, required: true },
  label: { type: String, default: 'Sports' },
})

// 'selection' sera maintenant un tableau de chaînes de caractères (ex: ['soccer', 'nba'])
const selection = defineModel({ type: Array, default: () => [] })

function toggle(sport) {
  // On utilise le slug (ou le titre en minuscules par sécurité) comme identifiant
  const identifier = sport.slug || sport.title.toLowerCase()

  selection.value = selection.value.includes(identifier)
    ? selection.value.filter((s) => s !== identifier)
    : [...selection.value, identifier]
}
</script>

<template>
  <div class="chips" role="group" :aria-label="label">
    <button
      v-for="sport in sports"
      :key="sport.id"
      type="button"
      class="chip"
      :class="{ 'chip--on': selection.includes(sport.slug || sport.title.toLowerCase()) }"
      :aria-pressed="selection.includes(sport.slug || sport.title.toLowerCase())"
      @click="toggle(sport)"
    >
      {{ sport.title }}
    </button>
  </div>
</template>

<style scoped>
/* Le CSS reste scrupuleusement identique */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  border: 1px solid var(--ink);
  background: transparent;
  border-radius: 999px;
  padding: 7px 16px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.chip:hover {
  background: var(--chalk-deep);
}

.chip--on {
  background: var(--ink);
  color: var(--chalk);
}

.chip--on::before {
  content: '✓ ';
  color: var(--lemon);
}
</style>