<template>
  <div class="search-view">
    <h1>GitHub Profile Analyzer</h1>
    <SearchBar />
  </div>
</template>

<script setup lang="ts">
import SearchBar from '@/components/SearchBar.vue'
</script>

<style scoped>
.search-view {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  gap: 1.5rem;
  padding: 2rem;

  h1 {
    font-size: clamp(28px, 6vw, 48px);
    font-weight: 700;
    background: linear-gradient(135deg, #fff 40%, var(--primary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -1px;
    text-align: center;
  }

  p {
    color: rgba(255,255,255,.5);
    font-size: 16px;
    margin-top: -.5rem;
  }
}
</style>
