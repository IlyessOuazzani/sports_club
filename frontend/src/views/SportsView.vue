<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const sports_icons = [
  { title: 'Soccer', icon: '⚽' },
  { title: 'NFL', icon: '🏈' },
  { title: 'NBA', icon: '🏀' },
  { title: 'MLB', icon: '⚾' },
  { title: 'NHL', icon: '🏒' },
  { title: 'Golf', icon: '⛳' },
  { title: 'Poker', icon: '🃏' },
  { title: 'RPM', icon: '🏎️' },
  { title: 'Tennis', icon: '🎾' },
  { title: 'Boxing', icon: '🥊' },
  { title: 'Olympics', icon: '🏅' },
  { title: 'Horse', icon: '🐎' }
]

const sports = ref([])

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3000/api/sports')
    const dbSports = await response.json()

    sports.value = dbSports.map(sport => {
      // On compare bien 'title' avec 'title'
      const match = sports_icons.find(s => s.title === sport.title)
      
      return {
        ...sport,
        icon: match ? match.icon : '🎯'
      }
    })
  } catch (error) {
    console.error('Server error trying to get sports:', error)
  }
})
</script>

<template>
  <section class="sports-page wrap">
    <p class="eyebrow">Browse by sport</p>
    <h1>Sports</h1>

    <div class="sports-grid">
      <RouterLink
        v-for="sport in sports"
        :key="sport.id"
        :to="`/sports/${sport.title}`" 
        class="sport-card"
      >
        <div class="icon">{{ sport.icon }}</div>

        <!-- On affiche bien le title -->
        <h2>{{ sport.title }}</h2>

        <p>{{ sport.description }}</p>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.sports-page {
  padding: 60px 0;
}

.sports-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-top: 36px;
}

.sport-card {
  text-decoration: none;
  color: inherit;
  background: white;
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  padding: 28px;
  transition: .25s;
}

.sport-card:hover {
  transform: translateY(-4px);
  border-color: var(--azure);
  box-shadow: 0 10px 30px rgba(0,0,0,.08);
}

.icon {
  font-size: 2.5rem;
}

h2 {
  margin: 16px 0 8px;
}

p {
  color: #666;
}
</style>