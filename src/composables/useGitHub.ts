import { ref } from 'vue'

const BASE_URL = 'https://api.github.com'
const TOKEN = import.meta.env.VITE_GITHUB_TOKEN

const headers: HeadersInit = TOKEN
  ? { Authorization: `Bearer ${TOKEN}` }
  : {}

export function useFetchProfile() {
  const profile = ref<GitHubUser | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchProfile(username: string) {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${BASE_URL}/users/${username}`, { headers })
      if (res.status === 404) throw new Error(`Usuario "${username}" no encontrado`)
      if (res.status === 403) throw new Error(`Rate limit de GitHub alcanzado. Espera unos minutos.`)
      if (!res.ok) throw new Error(`Error ${res.status}`)
      profile.value = await res.json()
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  return { profile, loading, error, fetchProfile }
}

export function useFetchRepos() {
  const repos = ref<GitHubRepo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchRepos(username: string) {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`, { headers })
      if (!res.ok) throw new Error(`Could not fetch repos`)
      repos.value = await res.json()
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  return { repos, loading, error, fetchRepos }
}

export function useFetchLanguages() {
  const languages = ref<Record<string, number>>({})
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchLanguages(username: string, repoName: string) {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(`${BASE_URL}/repos/${username}/${repoName}/languages`, { headers })
      if (!res.ok) throw new Error(`Could not fetch languages`)
      languages.value = await res.json()
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      loading.value = false
    }
  }

  return { languages, loading, error, fetchLanguages }
}

// Types
interface GitHubUser {
  login: string
  name: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
  following: number
  html_url: string
}

interface GitHubRepo {
  id: number
  name: string
  description: string
  stargazers_count: number
  forks_count: number
  language: string
  html_url: string
  updated_at: string
}