<script setup>
import { computed } from 'vue'

const props = defineProps({
  sport: { type: String, required: true },
  alt: { type: String, default: '' },
  ratio: { type: String, default: '16 / 9' },
})

const grounds = {
  Soccer: '#12503a',  
  NBA: '#9d4426',     
  Tennis: '#1d5c86',  
  Olympics: '#8d3a2d',
  RPM: '#2b3550',     
  NFL: '#1e472a',     
  MLB: '#8a5a44',     
  NHL: '#48607a',     
  Golf: '#3a7346',    
  Poker: '#1f4f35',   
  Boxing: '#1a1a1a',  
  Horse: '#6e4f3a',   
}

const ground = computed(() => grounds[props.sport] || '#2b3550')
</script>

<template>
  <figure class="visual" :style="{ aspectRatio: ratio }">
    <svg
      class="visual__court"
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      :aria-label="`Illustration: ${sport}`"
    >
      <rect width="400" height="240" :fill="ground" />
      <g fill="none" stroke="rgba(255,255,255,.72)" stroke-width="2">
        
        <!-- Soccer -->
        <template v-if="sport === 'Soccer'">
          <line x1="200" y1="0" x2="200" y2="240" />
          <circle cx="200" cy="120" r="46" />
          <rect x="0" y="60" width="62" height="120" />
          <rect x="338" y="60" width="62" height="120" />
        </template>

        <!-- NBA -->
        <template v-else-if="sport === 'NBA'">
          <rect x="0" y="76" width="86" height="88" />
          <circle cx="86" cy="120" r="30" />
          <path d="M0 22 A 148 148 0 0 1 0 218" />
          <line x1="330" y1="0" x2="330" y2="240" />
        </template>

        <!-- NFL -->
        <template v-else-if="sport === 'NFL'">
          <line x1="100" y1="0" x2="100" y2="240" />
          <line x1="200" y1="0" x2="200" y2="240" stroke-width="5" />
          <line x1="300" y1="0" x2="300" y2="240" />
          <line x1="150" y1="0" x2="150" y2="240" stroke-dasharray="10 20" />
          <line x1="250" y1="0" x2="250" y2="240" stroke-dasharray="10 20" />
        </template>

        <!-- MLB -->
        <template v-else-if="sport === 'MLB'">
          <polygon points="200,40 300,140 200,240 100,140" />
          <circle cx="200" cy="140" r="16" />
        </template>

        <!-- NHL -->
        <template v-else-if="sport === 'NHL'">
          <rect x="20" y="10" width="360" height="220" rx="50" />
          <line x1="130" y1="10" x2="130" y2="230" />
          <line x1="270" y1="10" x2="270" y2="230" />
          <line x1="200" y1="10" x2="200" y2="230" stroke-dasharray="8 8" />
        </template>

        <!-- Tennis -->
        <template v-else-if="sport === 'Tennis'">
          <rect x="24" y="30" width="352" height="180" />
          <line x1="200" y1="30" x2="200" y2="210" stroke-dasharray="6 7" />
          <line x1="24" y1="66" x2="376" y2="66" />
          <line x1="24" y1="174" x2="376" y2="174" />
          <line x1="90" y1="66" x2="90" y2="174" />
          <line x1="310" y1="66" x2="310" y2="174" />
        </template>

        <!-- Olympics -->
        <template v-else-if="sport === 'Olympics'">
          <path d="M-20 26 C 120 26 280 26 420 26" />
          <path d="M-20 74 C 120 68 280 68 420 74" />
          <path d="M-20 122 C 120 112 280 112 420 122" />
          <path d="M-20 170 C 120 156 280 156 420 170" />
          <path d="M-20 218 C 120 200 280 200 420 218" />
          <line x1="300" y1="0" x2="300" y2="240" stroke-width="5" />
        </template>

        <!-- RPM -->
        <template v-else-if="sport === 'RPM'">
          <line x1="0" y1="120" x2="400" y2="120" stroke-dasharray="34 26" stroke-width="4" />
          <line x1="0" y1="42" x2="400" y2="42" />
          <line x1="0" y1="198" x2="400" y2="198" />
          <path d="M150 74 L188 96 L150 118" />
          <path d="M212 142 L250 164 L212 186" />
        </template>

        <!-- Fallback -->
        <template v-else>
          <line x1="0" y1="48" x2="400" y2="48" stroke-dasharray="14 10" stroke-width="3" />
          <line x1="0" y1="96" x2="400" y2="96" stroke-dasharray="14 10" stroke-width="3" />
          <line x1="0" y1="144" x2="400" y2="144" stroke-dasharray="14 10" stroke-width="3" />
          <line x1="0" y1="192" x2="400" y2="192" stroke-dasharray="14 10" stroke-width="3" />
        </template>
      </g>
    </svg>

    <figcaption class="visual__tag">{{ sport }}</figcaption>
  </figure>
</template>

<style scoped>
.visual {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--ink);
}

.visual img, .visual__court {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.visual__tag {
  position: absolute;
  left: 12px;
  bottom: 12px;
  font-family: var(--data);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  background: var(--chalk);
  color: var(--ink);
  padding: 4px 10px;
  border-radius: 999px;
}
</style>