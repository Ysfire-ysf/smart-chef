<script setup>
import { ref, computed } from 'vue'
import { RECIPES } from '../data/recipes.js'
import { PAIR_RULES, SAFETY_TIPS, MYTH_BUSTS } from '../data/knowledge.js'
import KnowledgeCard from '../components/KnowledgeCard.vue'
import RecipeCard from '../components/RecipeCard.vue'
import RecipeModal from '../components/RecipeModal.vue'

const q = ref('')
const activeTag = ref('全部')
const openMatch = ref(null)

const ALL_TAGS = ['全部'].concat(
  Array.from(new Set(RECIPES.flatMap(function (r) { return r.tags })))
)

const filtered = computed(function () {
  return RECIPES.filter(function (r) {
    if (activeTag.value !== '全部' && r.tags.indexOf(activeTag.value) < 0) return false
    if (q.value) {
      var needle = q.value.trim()
      var hitName = r.name.indexOf(needle) >= 0
      var hitTag = r.tags.some(function (t) { return t.indexOf(needle) >= 0 })
      return hitName || hitTag
    }
    return true
  }).map(function (r) {
    return { recipe: r, coverage: 1, matched: 0, core: 0, missing: [] }
  })
})

const knowledge = ref(0)
const KNOW = { caution: PAIR_RULES, safety: SAFETY_TIPS, myth: MYTH_BUSTS }
const knowledgeGroups = [
  { name: '⚠️ 需要注意的搭配', list: PAIR_RULES },
  { name: '🚨 食材安全提醒', list: SAFETY_TIPS },
  { name: '🧐 谣言粉碎机', list: MYTH_BUSTS }
]
</script>

<template>
  <input class="search" v-model="q" placeholder="🔍 搜菜名或标签，如：快手 / 汤 / 高蛋白" />
  <div class="tag-tabs">
    <button v-for="t in ALL_TAGS" :key="t" class="tag-tab" :class="{ on: activeTag === t }" @click="activeTag = t">{{ t }}</button>
  </div>

  <div class="count-line">共 {{ filtered.length }} 道菜</div>
  <RecipeCard v-for="m in filtered" :key="m.recipe.id" :match="m" @open="openMatch = m" />

  <div class="sec-line">📚 搭配小知识</div>
  <div v-for="g in knowledgeGroups" :key="g.name" class="k-group">
    <div class="k-group-name">{{ g.name }}</div>
    <KnowledgeCard v-for="rule in g.list" :key="rule.title" :rule="rule" />
  </div>

  <RecipeModal v-if="openMatch" :match="openMatch" @close="openMatch = null" />
</template>

<style scoped>
.tag-tabs { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 4px; }
.tag-tab {
  border: 1px solid var(--line); background: #fff; border-radius: 18px;
  padding: 4px 12px; font-size: 12.5px; color: var(--ink-2);
}
.tag-tab.on { background: var(--brand); border-color: var(--brand); color: #fff; font-weight: 600; }
.count-line { font-size: 12px; color: var(--ink-2); margin: 8px 2px; }
.sec-line { font-weight: 800; font-size: 14px; margin: 18px 2px 8px; }
.k-group-name { font-weight: 700; font-size: 12.5px; color: var(--ink-2); margin: 8px 0 6px; }
</style>
