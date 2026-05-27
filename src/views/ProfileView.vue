<template>
  <div class="profile-view">
    <button class="back-btn" @click="router.push('/')">← Volver</button>

    <div v-if="loadingProfile">
      <LoadingSkeleton/>
    </div>

    <div v-else-if="errorProfile">
      <p>{{ errorProfile }}</p>
    </div>

    <div v-else-if="profile" class="profile-content">
      <ProfileCard :profile="profile!" />
      <LanguageChart v-if="Object.keys(allLanguages).length > 0" :languages="allLanguages" />

      <div v-if="loadingRepos">
        <LoadingSkeleton/>
        <LoadingSkeleton/>
        <LoadingSkeleton/>
      </div>

      <div v-else class="repos-grid">
        <RepoCard
          v-for="repo in paginatedRepos"
          :key="repo.id"
          :repo="repo"
        />
      </div>

      <div class="pagination">
        <button :disabled="currentPage === 1" @click="currentPage--">← Anterior</button>
        <span>{{ currentPage }} / {{ totalPages }}</span>
        <button :disabled="currentPage === totalPages" @click="currentPage++">Siguiente →</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed }  from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useFetchProfile, useFetchRepos, useFetchLanguages } from '@/composables/useGitHub';
import ProfileCard from '@/components/ProfileCard.vue'
import RepoCard from '@/components/RepoCard.vue';
import LanguageChart from '@/components/LanguageChart.vue';
import LoadingSkeleton from '@/components/LoadingSkeleton.vue';

const route = useRoute();
const router = useRouter();
const username = route.params.username as string

const { profile, loading: loadingProfile, error: errorProfile, fetchProfile } = useFetchProfile()
const { repos, loading: loadingRepos, fetchRepos } = useFetchRepos()
const { languages, fetchLanguages } = useFetchLanguages()

const allLanguages = ref<Record<string, number>>({})

const ITEMS_PER_PAGE = 9
const currentPage = ref(1)

const paginatedRepos = computed(() =>
  repos.value.slice(
    (currentPage.value - 1) * ITEMS_PER_PAGE,
    currentPage.value * ITEMS_PER_PAGE
  )
)

const totalPages = computed(() =>
  Math.ceil(repos.value.length / ITEMS_PER_PAGE)
)

onMounted(async () => {
  await fetchProfile(username)
  await fetchRepos(username)

  for (const repo of repos.value.slice(0, 10)) {
    await fetchLanguages(username, repo.name)
    for (const [lang, bytes] of Object.entries(languages.value)) {
      allLanguages.value[lang] = (allLanguages.value[lang] ?? 0) + (bytes as number)
    }
  }
})
</script>

<style scoped>
.profile-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 1rem;
  gap: 1.5rem;

  @media (min-width: 640px) {
    padding: 2rem;
  }

  .back-btn {
    background: transparent;
    border: 1px solid rgba(255,255,255,.2);
    color: var(--text);
    padding: 8px 16px;
    border-radius: .6em;
    cursor: pointer;
    align-self: flex-start;
    transition: border-color .2s ease;
    font-size: 14px;

    &:hover {
      border-color: rgba(255,255,255,.6);
    }
  }

  .profile-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    width: 100%;
    max-width: 800px;
  }

  .repos-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    width: 100%;

    @media (min-width: 480px) {
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    }
  }

  .pagination {
    display: flex;
    align-items: center;
    gap: 1rem;

    button {
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.2);
      color: var(--text);
      padding: 8px 16px;
      border-radius: .6em;
      cursor: pointer;
      font-size: 14px;
      transition: background-color .2s ease;

      &:hover:not(:disabled) {
        background-color: rgba(255,255,255,.15);
      }

      &:disabled {
        opacity: .3;
        cursor: not-allowed;
      }
    }

    span {
      color: rgba(255,255,255,.5);
      font-size: 14px;
    }
  }
}
</style>
