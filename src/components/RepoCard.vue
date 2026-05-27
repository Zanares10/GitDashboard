<template>
  <a class="repo-card" :href="repo.html_url" target="_blank">
    <div class="repo-header">
      <span class="repo-name">{{ repo.name }}</span>
      <span v-if="repo.language" class="language">{{ repo.language }}</span>
    </div>

    <p v-if="repo.description" class="description">{{ repo.description }}</p>

    <div class="repo-stats">
      <span>⭐ {{ repo.stargazers_count }}</span>
      <span>🍴 {{ repo.forks_count }}</span>
      <span>{{ formatDate(repo.updated_at) }}</span>
    </div>
  </a>
</template>

<script setup lang="ts">
interface GitHubRepo{
  name: string
  description: string
  stargazers_count: number
  forks_count: number
  language: string
  html_url: string
  updated_at: string
}

defineProps<{
  repo: GitHubRepo
}>()

function formatDate(date:string){
  return new Date(date).toLocaleDateString('es-ES',{
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
</script>

<style scoped>
.repo-card {
  display: flex;
  flex-direction: column;
  gap: .75rem;
  background-color: rgba(255,255,255,.05);
  border-radius: 1em;
  padding: 24px;
  border: 1px solid rgba(255,255,255,.15);
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: border-color .2s ease, background-color .2s ease, transform .15s ease;

  &:hover {
    border-color: var(--primary);
    background-color: rgba(255,255,255,.08);
    transform: translateY(-2px);
  }

  .repo-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .5rem;

    .repo-name {
      color: var(--primary);
      font-weight: 600;
      font-size: 16px;
    }

    .language {
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 5em;
      background-color: rgba(255,255,255,.1);
      border: 1px solid rgba(255,255,255,.2);
      white-space: nowrap;
    }
  }

  .description {
    font-size: 14px;
    color: rgba(255,255,255,.6);
    line-height: 1.5;
  }

  .repo-stats {
    display: flex;
    gap: 1rem;
    font-size: 13px;
    color: rgba(255,255,255,.5);
    margin-top: auto;
  }
}
</style>
