<script setup>
import { ref, computed } from 'vue'
import { CATS, INGREDIENTS, byId, catById } from '../data/ingredients.js'
import { freshness } from '../lib/recommend.js'
import { useFridge } from '../stores/fridge.js'

const fridge = useFridge()
const activeCat = ref('veg')
const q = ref('')

const soonCount = computed(function () {
  return fridge.foods.filter(function (f) {
    var fr = freshness(f)
    return fr.level !== 'fresh'
  }).length
})

const listToAdd = computed(function () {
  return INGREDIENTS.filter(function (i) {
    if (q.value && i.name.indexOf(q.value.trim()) < 0) return false
    return !q.value ? i.cat === activeCat.value : true
  })
})

const grouped = computed(function () {
  var map = {}
  fridge.foods.forEach(function (f) {
    var i = byId[f.fid]
    if (!i) return
    ;(map[i.cat] = map[i.cat] || []).push({ food: f, ing: i })
  })
  return map
})

function add(fid) {
  fridge.add(fid, 1)
}
function dec(fid) {
  var f = fridge.foods.find(function (x) { return x.fid === fid })
  if (f) fridge.setCount(fid, f.count - 1)
}
function inc(fid) {
  var f = fridge.foods.find(function (x) { return x.fid === fid })
  if (f) fridge.setCount(fid, f.count + 1)
}
function freshTag(f) {
  var fr = freshness(f)
  if (fr.level === 'expired') return { cls: 'danger', text: '已过期' }
  if (fr.level === 'soon') return { cls: 'warn', text: '尽快吃' }
  return null
}
</script>

<template>
  <div class="card" v-if="fridge.hasFood">
    <div style="display:flex;align-items:center;gap:8px">
      <b>冰箱里有 {{ fridge.foods.length }} 种食材</b>
      <span v-if="soonCount" class="chip warn">{{ soonCount }} 个需要尽快吃掉</span>
    </div>
    <div v-for="(items, cat) in grouped" :key="cat" style="margin-top:10px">
      <div class="cat-line">{{ catById[cat].emoji }} {{ catById[cat].name }}</div>
      <div v-for="row in items" :key="row.food.fid" class="food-row">
        <span class="f-emoji">{{ row.ing.emoji }}</span>
        <div class="f-info">
          <b>{{ row.ing.name }}</b>
          <span v-if="freshTag(row.food)" class="chip" :class="freshTag(row.food).cls" style="margin-left:6px">{{ freshTag(row.food).text }}</span>
        </div>
        <div class="stepper">
          <button @click="dec(row.food.fid)">−</button>
          <span class="n">{{ row.food.count }}</span>
          <button @click="inc(row.food.fid)">+</button>
        </div>
        <button class="del" @click="fridge.remove(row.food.fid)">🗑</button>
      </div>
    </div>
    <button class="btn ghost mini" style="margin-top:12px" @click="fridge.clear()">清空冰箱</button>
  </div>

  <div class="card">
    <b>往冰箱里加食材</b>
    <input class="search" style="margin:10px 0 8px" v-model="q" placeholder="🔍 搜索食材，如：鸡蛋 / 番茄" />
    <div v-if="!q" class="cat-tabs">
      <button v-for="c in CATS" :key="c.id" class="cat-tab" :class="{ on: activeCat === c.id }" @click="activeCat = c.id">
        {{ c.emoji }} {{ c.name }}
      </button>
    </div>
    <div class="food-grid" style="margin-top:10px">
      <button v-for="i in listToAdd" :key="i.id" class="food-chip" :class="{ added: fridge.map[i.id] }" @click="add(i.id)">
        {{ i.emoji }} {{ i.name }}<span v-if="fridge.map[i.id]"> ×{{ fridge.map[i.id] }}</span>
      </button>
    </div>
    <div class="h-sub" style="margin-top:10px">点一下加 1 份，冰箱里的数量可以再调。蔬菜按 5 天、肉蛋 3 天自动提醒保质期。</div>
  </div>
</template>

<style scoped>
.cat-line { font-weight: 700; font-size: 12.5px; color: var(--ink-2); margin: 8px 0 4px; }
.food-row { display: flex; align-items: center; gap: 10px; padding: 7px 0; border-bottom: 1px dashed var(--line); }
.food-row:last-child { border-bottom: none; }
.f-emoji { font-size: 22px; }
.f-info { flex: 1; font-size: 14px; }
.del { border: none; background: transparent; font-size: 16px; opacity: .55; }
.del:hover { opacity: 1; }
.cat-tabs { display: flex; flex-wrap: wrap; gap: 7px; }
.cat-tab {
  border: 1px solid var(--line); background: #fff; border-radius: 18px;
  padding: 5px 11px; font-size: 12.5px; color: var(--ink-2);
}
.cat-tab.on { background: var(--brand); border-color: var(--brand); color: #fff; font-weight: 600; }
.food-chip.added { border-color: var(--green); background: var(--green-bg); color: var(--green); font-weight: 600; }
</style>
