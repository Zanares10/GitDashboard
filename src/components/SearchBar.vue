<template>
  <div class="search-bar">
    <form @submit.prevent="handleSearch">
      <input
        v-model="query"
        type="text"
        placeholder="Busca un usuario de GitHub..."
        autofocus
      />
      <button type="submit" :disabled="!query.trim()">Buscar</button>
    </form>

    <ul v-if="searches.length > 0" class="recent">
      <li
        v-for="username in searches"
        :key="username"
        @click="goToProfile(username)"
      >
        {{ username }}
      </li>
      <li class="clear" @click="clearSearches">Borrar historial</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRecentSearches } from '@/composables/useLocalStorage'

const router = useRouter()
const query = ref('')
const { searches, addSearch, clearSearches } = useRecentSearches()

function handleSearch() {
  const username = query.value.trim()
  if (!username) return
  goToProfile(username)
}

function goToProfile(username: string) {
  addSearch(username)
  router.push(`/profile/${username}`)
  query.value = ''
}
</script>


<style scoped>
.search-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;
  max-width: 560px;

  form {
    display: flex;
    width: 100%;
  }

  input {
    flex: 1;
    padding: 14px 20px;
    border-radius: .8em 0 0 .8em;
    border: 1px solid rgba(255,255,255,.25);
    border-right: none;
    background-color: rgba(255,255,255,.05);
    outline: 0;
    transition: border-color .25s ease, background-color .25s ease;
    font-size: 15px;
    color: #fff;

    &::placeholder {
      color: rgba(255,255,255,.3);
    }

    &:focus {
      border-color: var(--primary);
      background-color: rgba(255,255,255,.08);
      border-right: none;
    }
  }

  button {
    padding: 14px 22px;
    font-size: 15px;
    border-radius: 0 .8em .8em 0;
    border: 1px solid rgba(255,255,255,.25);
    border-left: none;
    outline: 0;
    background-color: var(--primary);
    color: #fff;
    font-weight: 600;
    cursor: pointer;
    transition: opacity .2s ease;

    &:hover:not(:disabled) {
      opacity: .85;
    }

    &:disabled {
      opacity: .4;
      cursor: not-allowed;
    }
  }

  .recent {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
    width: 100%;

    li {
      padding: 6px 14px;
      border-radius: 5em;
      background-color: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.15);
      font-size: 13px;
      color: rgba(255,255,255,.7);
      cursor: pointer;
      transition: background-color .2s ease;

      &:hover {
        background-color: rgba(255,255,255,.15);
        color: #fff;
      }

      &.clear {
        color: rgba(255,100,100,.7);
        border-color: rgba(255,100,100,.2);

        &:hover {
          background-color: rgba(255,100,100,.1);
          color: rgba(255,100,100,1);
        }
      }
    }
  }
}
</style>