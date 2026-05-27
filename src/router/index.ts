import { createRouter, createWebHistory } from 'vue-router'
import SearchView from '../views/SearchView.vue'
import ProfileView from '../views/ProfileView.vue'

const routes = [
  { path: '/', component: SearchView },
  { path: '/profile/:username', component: ProfileView },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
