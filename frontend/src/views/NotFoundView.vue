<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="wrap page">
    <p class="number">404</p>
    <h1 class="title">Off the pitch</h1>
    <p class="text">This page does not exist, or it has been taken down. The feed is still here.</p>
    <div class="actions">
      <RouterLink class="btn" to="/">Back to the feed</RouterLink>
      <RouterLink class="btn btn--ghost" to="/explore">Explore</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 100px 0;
  text-align: center;
}

.number {
  font-family: var(--display);
  font-size: clamp(6rem, 26vw, 15rem);
  line-height: 0.8;
  color: var(--chalk-deep);
}

.title {
  font-size: clamp(2rem, 6vw, 3rem);
  margin: 18px 0 14px;
}

.text {
  color: var(--ink-soft);
  margin: 0 auto 30px;
  max-width: 40ch;
}

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
</style>