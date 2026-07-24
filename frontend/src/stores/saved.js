// Fichier : src/stores/saved.js
import { ref, computed } from 'vue'

// On charge les articles sauvegardés depuis le navigateur de l'utilisateur
const savedArticles = ref(JSON.parse(localStorage.getItem('savedArticles')) || [])

export function useSaved() {

    // Compte le nombre d'articles
    const count = computed(() => savedArticles.value.length)

    // Vérifie si un article est déjà sauvegardé en cherchant son lien
    const isSaved = (articleLink) => {
        return savedArticles.value.some(article => article.link === articleLink)
    }

    // Ajoute ou retire un article des favoris
    const toggle = (article) => {
        // Si la fonction reçoit seulement un lien (String), on stoppe
        // (Il faut passer l'objet article complet depuis le composant)
        if (typeof article === 'string') {
            console.warn("useSaved.toggle() nécessite l'objet article complet, pas juste le lien.")
            return
        }

        const index = savedArticles.value.findIndex(a => a.link === article.link)

        if (index === -1) {
            // S'il n'y est pas, on l'ajoute
            savedArticles.value.push(article)
        } else {
            // S'il y est déjà, on le retire (Toggle)
            savedArticles.value.splice(index, 1)
        }

        // On sauvegarde la nouvelle liste dans le navigateur
        localStorage.setItem('savedArticles', JSON.stringify(savedArticles.value))
    }

    return {
        savedArticles,
        count,
        isSaved,
        toggle
    }
}