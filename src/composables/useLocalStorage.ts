// src/composables/useLocalStorage.ts
import { ref } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const stored = localStorage.getItem(key)
  const initial = stored ? JSON.parse(stored) : defaultValue

  const data = ref<T>(initial)

  function save(value: T) {
    data.value = value
    localStorage.setItem(key, JSON.stringify(value))
  }

  return { data, save }
}

export function useRecentSearches() {
  const MAX = 5
  const { data: searches, save } = useLocalStorage<string[]>('recent-searches', [])

  function addSearch(username: string) {
    const updated = [
      username,
      ...searches.value.filter(s => s !== username)
    ].slice(0, MAX)

    save(updated)
  }

  function clearSearches() {
    save([])
  }

  return { searches, addSearch, clearSearches }
}
