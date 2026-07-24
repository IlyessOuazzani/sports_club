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
        if (!isLoggedIn.value) throw new Error("You must be connected.")

        try {
            const sportsRes = await fetch('http://localhost:3000/api/sports')
            const allSports = await sportsRes.json()

            const currentFavs = user.value.favoriteSports || []
            
            const titlesToAdd = selectedSportTitles.filter(t => !currentFavs.includes(t))
            const titlesToRemove = currentFavs.filter(t => !selectedSportTitles.includes(t))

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

            for (const title of titlesToRemove) {
                const sport = allSports.find(s => s.title.toLowerCase() === title.toLowerCase())
                if (sport) {
                    await fetch(`http://localhost:3000/api/users/${user.value.id}/sports/${sport.id}`, {
                        method: 'DELETE'
                    })
                }
            }

            user.value.favoriteSports = selectedSportTitles
            localStorage.setItem('user', JSON.stringify(user.value))

        } catch (error) {
            console.error("Erreur lors de la mise à jour des favoris", error)
            throw error
        }
    }

    const updateProfile = async (updatedData) => {
        if (!isLoggedIn.value) throw new Error("You have to be log in.");

        try {
            const response = await fetch(`http://localhost:3000/api/users/${user.value.id}/update`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.value}`
                },
                body: JSON.stringify(updatedData)
            });

            if (!response.ok) throw new Error("Error updating informations.");

            user.value = { ...user.value, ...updatedData };
            localStorage.setItem('user', JSON.stringify(user.value));

        } catch (error) {
            throw error;
        }
    };

    const deleteAccount = async () => {
        if (!isLoggedIn.value) return;
        if (!confirm("You are about to delete your account, continue ?")) return;

        try {
            const response = await fetch(`http://localhost:3000/api/users/${user.value.id}/delete`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': `Bearer ${token.value}`
                }
            });

            if (!response.ok) throw new Error("Error deleting your account.");

            logout();
            
        } catch (error) {
            throw error;
        }
    };

    const updatePassword = async (currentPassword, newPassword) => {
        if (!isLoggedIn.value) throw new Error("Vous devez être connecté.");

        try {
            const response = await fetch(`http://localhost:3000/api/users/${user.value.id}/password`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.value}`
                },
                body: JSON.stringify({ currentPassword, newPassword })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error);
            }
        } catch (error) {
            throw error;
        }
    };

    return {
        user, token, isLoggedIn, displayName,
        logout, setUser, updateSports, updateProfile, deleteAccount, updatePassword
    }
}