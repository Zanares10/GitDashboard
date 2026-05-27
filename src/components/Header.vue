<script setup>
import { useRoute, useRouter } from 'vue-router';

const router = useRouter()
</script>

<template>
<header>
    <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about/">About</RouterLink>
    </nav>
</header>
</template>

<style scoped>
</style>