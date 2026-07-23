<script setup>
import { RouterLink } from 'vue-router'

const sports = [
  {
    name: 'Football',
    icon: '⚽',
    slug: 'football',
    description: 'Premier League, LaLiga, Ligue 1, Champions League',
  },
  {
    name: 'Basketball',
    icon: '🏀',
    slug: 'basketball',
    description: 'NBA and international competitions',
  },
  {
    name: 'Tennis',
    icon: '🎾',
    slug: 'tennis',
    description: 'ATP, WTA and Grand Slams',
  },
  {
    name: 'Formula 1',
    icon: '🏎️',
    slug: 'formula-1',
    description: 'Grand Prix, standings and drivers',
  },
  {
    name: 'Rugby',
    icon: '🏉',
    slug: 'rugby',
    description: 'Top 14, Six Nations and World Cup',
  },
  {
    name: 'Volleyball',
    icon: '🏐',
    slug: 'volleyball',
    description: 'National and international competitions',
  },
]
</script>

<template>
  <section class="sports-page wrap">
    <p class="eyebrow">Browse by sport</p>
    <h1>Sports</h1>

    <div class="sports-grid">
      <RouterLink
        v-for="sport in sports"
        :key="sport.slug"
        :to="`/sports/${sport.slug}`"
        class="sport-card"
      >
        <div class="icon">{{ sport.icon }}</div>

        <h2>{{ sport.name }}</h2>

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