import { reactive, computed } from 'vue'
import { syncSavedArticles } from '@/services/api'

const KEY = 'sc_saved'

const state = reactive({
  ids: JSON.parse(localStorage.getItem(KEY) || '[]'),
})

function persist() {
  localStorage.setItem(KEY, JSON.stringify(state.ids))
  // Quand l'API sera branchée, la liste remonte au serveur.
  syncSavedArticles(state.ids).catch(() => {})
}

export function useSaved() {
  return {
    savedIds: computed(() => state.ids),
    count: computed(() => state.ids.length),

    isSaved: (id) => state.ids.includes(Number(id)),

    toggle(id) {
      const value = Number(id)
      state.ids = state.ids.includes(value)
        ? state.ids.filter((i) => i !== value)
        : [value, ...state.ids]
      persist()
    },

    clear() {
      state.ids = []
      persist()
    },
  }
}
