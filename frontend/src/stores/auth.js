import { ref, computed } from 'vue'

const user = ref(JSON.parse(localStorage.getItem('user')) || null)
const token = ref(localStorage.getItem('token') || null)

export function useAuth() {

    const isLoggedIn = computed(() => !!user.value && !!token.value)
    const displayName = computed(() => user.value?.name?.split(' ')[0] || '')

    const logout = () => {
        user.value = null
        token.value = null
        localStorage.removeItem('user')
        localStorage.removeItem('token')
    }

    const setUser = (userData, userToken) => {
        user.value = userData
        token.value = userToken
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('token', userToken)
    }

    const updateSports = async (selectedSportTitles) => {
        if (!isLoggedIn.value) throw new Error("Vous devez être connecté.")

        try {
            // 1. Récupérer la base des sports pour convertir les titres en IDs
            const sportsRes = await fetch('http://localhost:3000/api/sports')
            const allSports = await sportsRes.json()

            // 2. Identifier les anciens et nouveaux favoris
            const currentFavs = user.value.favoriteSports || []
            
            // Ceux présents dans la nouvelle sélection mais pas dans l'ancienne = à AJOUTER
            const titlesToAdd = selectedSportTitles.filter(t => !currentFavs.includes(t))
            // Ceux présents dans l'ancienne sélection mais plus dans la nouvelle = à SUPPRIMER
            const titlesToRemove = currentFavs.filter(t => !selectedSportTitles.includes(t))

            // 3. Exécuter les requêtes d'ajout (POST)
            for (const title of titlesToAdd) {
                const sport = allSports.find(s => s.title.toLowerCase() === title.toLowerCase())
                if (sport) {
                    await fetch('http://localhost:3000/api/favorites', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            user_id: user.value.id, 
                            sport_id: sport.id 
                        })
                    })
                }
            }

            // 4. Exécuter les requêtes de suppression (DELETE)
            for (const title of titlesToRemove) {
                const sport = allSports.find(s => s.title.toLowerCase() === title.toLowerCase())
                if (sport) {
                    await fetch(`http://localhost:3000/api/users/${user.value.id}/sports/${sport.id}`, {
                        method: 'DELETE'
                    })
                }
            }

            // 5. Mettre à jour l'affichage en local une fois les requêtes terminées
            user.value.favoriteSports = selectedSportTitles
            localStorage.setItem('user', JSON.stringify(user.value))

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