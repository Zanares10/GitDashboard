<template>
  <div class="profile-card">
    <img :src="profile.avatar_url" :alt="profile.login">

    <div class="info">
      <h1>{{ profile.name }}</h1>
      <p class="username">@{{ profile.login }}</p>
      <p v-if="profile.bio" class="bio">{{ profile.bio }}</p>
    </div>

    <div class="stats">
      <div class="stat">
        <span class="number">{{ profile.public_repos }}</span>
        <span class="label">Repos</span>
      </div>
      <div class="stat">
        <span class="number">{{ profile.followers }}</span>
        <span class="label">Seguidores</span>
      </div>
      <div class="stat">
        <span class="number">{{ profile.following }}</span>
        <span class="label">Siguiendo</span>
      </div>
    </div>

    <a :href="profile.html_url" target="_blank"></a>
  </div>
</template>

<script setup lang="ts">
interface GitHubUser{
  login: string
  name: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
  following: number
  html_url: string
}

defineProps<{
  profile: GitHubUser
}>()
</script>

<style scoped>
.profile-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;

  @media (min-width: 640px) {
    flex-direction: row;
    gap: 2rem;
  }
  background: linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02));
  border-radius: 1.2em;
  padding: 32px;
  border: 1px solid rgba(255,255,255,.12);
  width: 100%;
  max-width: 800px;

  img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: 3px solid rgba(255,255,255,.15);
    flex-shrink: 0;
  }

  .info {
    display: flex;
    flex-direction: column;
    flex: 1;

    h1 {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 2px;
    }

    .username {
      color: var(--primary);
      margin-bottom: 10px;
      font-size: 15px;
    }

    .bio {
      color: rgba(255,255,255,.6);
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 1rem;
    }
  }

  .stats {
    display: flex;
    align-items: center;
    gap: .75rem;
    flex-direction: column;
    min-width: 150px;

    @media (max-width: 640px) {
      min-width: 50px;
      flex-direction: row;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 5px;
    }

    .stat {
      background-color: rgba(255,255,255,.07);
      padding: 6px 14px;
      border-radius: 1em;
      display: flex;
      align-items: center;
      flex-direction: column;
      gap: .1rem;
      border: 1px solid rgba(255,255,255,.12);
      width: 100%;

      @media (max-width: 640px) {
      width: 30%;
      padding: 2rem;
    }

      .number {
        font-weight: 700;
        font-size: 15px;
      }

      .label {
        font-size: 13px;
        color: rgba(255,255,255,.5);
      }
    }
  }
}
</style>
