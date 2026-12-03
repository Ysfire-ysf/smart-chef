<script setup>
import { computed } from 'vue'
import { rankRecipes, freshness, dishesUsing } from '../lib/recommend.js'
import { dishNutrition, sumNutrition, analyzeMeal } from '../lib/nutrition.js'
import { RECIPES } from '../data/recipes.js'
import { byId } from '../data/ingredients.js'
import { useFridge } from '../stores/fridge.js'
import { useMenu } from '../stores/menu.js'
import RecipeCard from '../components/RecipeCard.vue'
import RecipeModal from '../components/RecipeModal.vue'
import NutritionBar from '../components/NutritionBar.vue'

const fridge = useFridge()
const menu = useMenu()
const openMatch = ref(null)
const showAll = ref(false)

var rank = computed(function () {
  return rankRecipes(fridge.map)
})

/** 能直接做的（覆盖率100%）+ 差一点点的（>=60%）优先展示 */
var readyList = computed(function () {
  return rank.value.filter(function (m) { return m.coverage === 1 })
})
var almostList = computed(function () {
  return rank.value.filter(function (m) { return m.coverage < 1 && m.coverage >= 0.6 })
})
var farList = computed(function () {
  return rank.value.filter(function (m) { return m.coverage < 0.6 })
})
var shownList = computed(function () {
  var merged = readyList.value.concat(almostList.value)
  return showAll.value ? merged.concat(farList.value) : merged
})

/** 催消耗：快过期/过期食材 + 能消耗它们的菜 */
var expiring = computed(function () {
  return fridge.foods.map(function (f) {
    return { food: f, ing: byId[f.fid], fr: freshness(f) }
  }).filter(function (row) { return row.fr.level !== 'fresh' })
})
var expiringDishes = computed(function () {
  var ids = expiring.value.map(function (r) { return r.food.fid })
  if (!ids.length) return []
  var set = {}
  ids.forEach(function (id) { set[id] = 1 })
  return rank.value.filter(function (m) {
    return m.recipe.ing.some(function (row) { return set[row[0]] && m.coverage >= 0.5 })
  }).slice(0, 3)
})

/** 今日菜单营养分析 */
var menuAnalysis = computed(function () {
  if (!menu.ids.length) return null
  var list = menu.ids.map(function (rid) {
    var r = RECIPES.find(function (x) { return x.id === rid })
    return r ? dishNutrition(r) : null
  }).filter(Boolean)
  return analyzeMeal(sumNutrition(list))
})
</script>

<template>
  <div v-if="!fridge.hasFood" class="card empty">
    <div class="big">🧊</div>
    先去「我的冰箱」把现有的食材点一遍，<br>我马上告诉你今天能做什么。
    <div style="margin-top:14px"><router-link to="/fridge"><button class="btn">🧊 去填冰箱</button></router-link></div>
  </div>

  <template v-else>
    <div class="card tip-card" v-if="expiring.length">
      <b>⏰ 先吃掉这些：</b>
      <div class="exp-chips">
        <span v-for="row in expiring" :key="row.food.fid" class="chip" :class="row.fr.level === 'expired' ? 'danger' : 'warn'">
          {{ row.ing.emoji }} {{ row.ing.name }}
        </span>
      </div>
      <div v-if="expiringDishes.length" class="h-sub" style="margin-top:6px">
        顺便推荐：{{ expiringDishes.map(function (m) { return m.recipe.name }).join('、') }} 都用得上。
      </div>
    </div>

    <div v-if="readyList.length" class="sec-line">✅ 今天就能开火（{{ readyList.length }}）</div>
    <div v-else class="card empty" style="padding:24px">
      还没有菜能直接做，先看看下面这些「差一点点」的，<br>或者去 <b>菜谱库</b> 找灵感补齐食材。
    </div>
    <RecipeCard v-for="m in shownList" :key="m.recipe.id" :match="m" @open="openMatch = m" />

    <div class="sec-line" v-if="almostList.length && readyList.length">🔧 差一点点就能做（{{ almostList.length }}）</div>

    <div v-if="!showAll && farList.length" style="text-align:center;margin:4px 0 14px">
      <button class="btn ghost mini" @click="showAll = true">还有 {{ farList.length }} 道缺得多的，展开看看</button>
    </div>

    <div class="card" v-if="menuAnalysis">
      <b>🥗 今日菜单营养分析</b>
      <div class="h-sub">{{ menu.ids.map(function (rid) { var r = RECIPES.find(function (x) { return x.id === rid }); return r ? r.name : '' }).join(' + ') }}</div>
      <div style="margin-top:8px">
        <NutritionBar v-for="it in menuAnalysis.items" :key="it.key" :name="it.name" :unit="it.unit" :value="it.value" :target="it.target" />
      </div>
      <div style="margin-top:10px">
        <div v-for="(s, i) in menuAnalysis.suggestions" :key="i" class="sug" :class="s.level">{{ s.text }}</div>
      </div>
      <button class="btn ghost mini" style="margin-top:10px" @click="menu.clear()">清空今日菜单</button>
    </div>
  </template>

  <RecipeModal v-if="openMatch" :match="openMatch" @close="openMatch = null" />
</template>

<style scoped>
.tip-card { background: #fffbe9; }
.exp-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.sec-line { font-weight: 800; font-size: 14px; margin: 14px 2px 8px; }
.sug { border-radius: 10px; padding: 8px 11px; font-size: 12.5px; margin-bottom: 6px; }
.sug.warn { background: var(--warn-bg); color: #8a6100; }
.sug.info { background: var(--info-bg); color: #2b5cc0; }
.sug.good { background: var(--green-bg); color: var(--green); }
</style>
