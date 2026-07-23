<script setup>
let counter = 0

defineProps({
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  autocomplete: { type: String, default: 'off' },
})

const model = defineModel({ type: String, default: '' })
const id = `field-${++counter}`
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <input
      :id="id"
      v-model="model"
      :type="type"
      :autocomplete="autocomplete"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id}-error` : undefined"
    />
    <p v-if="hint && !error" class="field__hint">{{ hint }}</p>
    <p v-if="error" :id="`${id}-error`" class="field__error">{{ error }}</p>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-family: var(--data);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

input {
  border: 0;
  border-bottom: 2px solid var(--ink);
  background: transparent;
  padding: 10px 2px;
  font-size: 1.05rem;
  font-family: var(--body);
  color: var(--ink);
  border-radius: 0;
  width: 100%;
}

input:focus {
  outline: none;
  border-color: var(--azure);
}

input[aria-invalid='true'] {
  border-color: var(--brick);
}

.field__hint,
.field__error {
  font-size: 0.82rem;
}

.field__hint {
  color: var(--ink-soft);
}

.field__error {
  color: var(--brick);
  font-weight: 600;
}
</style>