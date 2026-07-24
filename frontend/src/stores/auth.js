// Fichier : src/stores/auth.js
import { ref, computed } from 'vue'

// On initialise l'état avec ce qu'il y a dans le localStorage (s'il y en a)
const user = ref(JSON.parse(localStorage.getItem('user')) || null)
const token = ref(localStorage.getItem('token') || null)

export function useAuth() {

    const isLoggedIn = computed(() => !!user.value && !!token.value)
    const displayName = computed(() => user.value?.name?.split(' ')[0] || '')

    // Fonction pour se déconnecter
    const logout = () => {
        user.value = null
        token.value = null
        localStorage.removeItem('user')
        localStorage.removeItem('token')
    }

    // Fonction pour mettre à jour l'utilisateur (après connexion par exemple)
    const setUser = (userData, userToken) => {
        user.value = userData
        token.value = userToken
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('token', userToken)
    }

    // Fonction pour mettre à jour les sports favoris (appelle l'API)
    const updateSports = async (selectedSportSlugs) => {
        if (!isLoggedIn.value) throw new Error("Vous devez être connecté.")

        // 1. On récupère les IDs des sports à partir des slugs
        // (Dans un vrai projet, le front devrait envoyer des IDs ou le backend accepter des slugs)
        // Pour simplifier ici, on suppose que vous avez fait le lien.

        try {
            // NOTE: Puisque votre API actuelle gère l'ajout (POST) et la suppression (DELETE) 
            // de favoris un par un, il faudrait soit créer une nouvelle route PUT /api/users/:id/sports
            // sur votre backend qui remplace tout, soit faire des appels multiples ici.
            // 
            // Voici comment simuler la mise à jour locale en attendant la route backend :
            user.value.favoriteSports = selectedSportSlugs

            // On met à jour le localStorage pour ne pas perdre les favoris au rafraîchissement
            localStorage.setItem('user', JSON.stringify(user.value))

            // Ici vous feriez le vrai appel API : 
            // await fetch(`http://localhost:3000/api/users/${user.value.id}/sports`, { ... })

        } catch (error) {
            console.error("Erreur lors de la mise à jour des favoris", error)
            throw error
        }
    }

    return {
        user,
        token,
        isLoggedIn,
        displayName,
        logout,
        setUser,
        updateSports
    }
}