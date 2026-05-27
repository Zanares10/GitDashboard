<template>
  <div class="language-chart">
    <div class="bar">
      <span
        v-for="(percentage, language) in percentages"
        :key="language"
        :style="{ width: percentage + '%', backgroundColor: getColor(language) }"
        :title="`${language}: ${percentage}%`"
      />
    </div>

    <ul class="legend">
      <li v-for="(percentage, language) in percentages" :key="language">
        <span class="dot" :style="{ backgroundColor: getColor(language) }" />
        {{ language }} <span class="percentage">{{ percentage }}%</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  languages: Record<string, number>
}>()

const COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Vue: '#42b883',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Rust: '#dea584',
  Go: '#00ADD8',
}

const percentages = computed(() => {
  const total = Object.values(props.languages).reduce((sum, n) => sum + n, 0)

  return Object.fromEntries(
    Object.entries(props.languages)
      .map(([lang, bytes]) => [lang, Math.round((bytes / total) * 100)])
      .sort((a, b) => (b[1] as number) - (a[1] as number))
  )
})

function getColor(language: string | number) {
  return COLORS[String(language)] ?? '#8b949e'
}
</script>

<style scoped>
.language-chart {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02));
  border-radius: 1.2em;
  padding: 24px;
  border: 1px solid rgba(255,255,255,.12);
  width: 100%;

  .bar {
    display: flex;
    height: 8px;
    border-radius: 5em;
    overflow: hidden;
    gap: 2px;

    span {
      border-radius: 5em;
      transition: opacity .2s ease;

      &:hover {
        opacity: .8;
      }
    }
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    padding: 0;
    gap: .5rem;

    li{
      padding: 8px 16px;
      background-color: rgba(255,255,255,.2);
      border-radius: 5em;
      border: 1px solid rgba(255,255,255,.3);
      display: flex;
      justify-content: center;
      align-items: center;
      gap: .5rem;
      font-size: 14px;
      color: rgba(255,255,255,.7);

      .dot{
        width: 8px;
        height: 8px;
        display: block;
        border-radius: 50%;
      }

      .percentage{
        color: white;
        font-size: 16px;
        font-weight: 600;
      }
    }
  }
}
</style>
