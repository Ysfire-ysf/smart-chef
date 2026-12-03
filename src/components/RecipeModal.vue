<script setup>
import { computed } from 'vue'
import { byId, isOptional } from '../data/ingredients.js'
import { dishNutrition } from '../lib/nutrition.js'
import { missingOf } from '../lib/recommend.js'
import { useFridge } from '../stores/fridge.js'
import { useMenu } from '../stores/menu.js'
import { useShoppingList } from '../stores/shoppingList.js'
import NutritionBar from './NutritionBar.vue'

const props = defineProps({ match: Object })
const emit = defineEmits(['close'])

const fridge = useFridge()
const menu = useMenu()
const list = useShoppingList()

const r = computed(function () { return props.match.recipe })
const nutri = computed(function () { return dishNutrition(r.value) })
const inMenu = computed(function () { return menu.ids.includes(r.value.id) })
const missing = computed(function () { return missingOf(r.value, fridge.map) })

const ingRows = computed(function () {
  return r.value.ing.map(function (row) {
    var id = row[0], need = row[1]
    var i = byId[id]
    var have = fridge.map[id] || 0
    var opt = isOptional(id)
    var ok = opt || have >= need
    return { name: i.name + (need % 1 ? '' : ' × ' + need), opt: opt, ok: ok, lack: ok ? 0 : Math.ceil(need - have), emoji: i.emoji }
  })
})

function addMissing() {
  list.add(missing.value.map(function (m) { return m.name + ' ×' + m.lack }))
  emit('close')
}
function toggleMenu() {
  menu.toggle(r.value.id)
}
</script>

<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal">
      <div class="modal-head">
        <span style="font-size:32px">{{ r.emoji }}</span>
        <div>
          <h3>{{ r.name }}</h3>
          <div style="font-size:12px;color:var(--ink-2)">⏱ {{ r.time }} 分钟 · 难度 {{ '★'.repeat(r.difficulty) }} · {{ r.tags.join(' / ') }}</div>
        </div>
        <button class="modal-close" @click="emit('close')">×</button>
      </div>

      <div class="sec-title">🥘 需要的食材</div>
      <div class="ing-grid">
        <span v-for="row in ingRows" :key="row.name" class="ing-item" :class="{ lack: !row.ok }">
          {{ row.emoji }} {{ row.name }}
          <template v-if="row.opt"><i class="opt-mark">可缺</i></template>
          <template v-else-if="row.ok">✓</template>
          <template v-else><b class="lack-mark">缺{{ row.lack }}</b></template>
        </span>
      </div>

      <div class="sec-title">👩‍🍳 做法</div>
      <div v-for="(s, i) in r.steps" :key="i" class="step">
        <span class="no">{{ i + 1 }}</span><span class="tx">{{ s }}</span>
      </div>
      <div class="tip-note">💡 {{ r.tip }}</div>

      <div class="sec-title">🥗 这道菜的营养（估算）</div>
      <NutritionBar name="热量" unit="kcal" :value="nutri.kcal" :target="[500, 800]" />
      <NutritionBar name="蛋白质" unit="g" :value="nutri.protein" :target="[20, 40]" />
      <NutritionBar name="脂肪" unit="g" :value="nutri.fat" :target="[15, 30]" />
      <NutritionBar name="碳水" unit="g" :value="nutri.carb" :target="[50, 80]" />
      <NutritionBar name="膳食纤维" unit="g" :value="nutri.fiber" :target="[5, 100]" />

      <div class="modal-acts">
        <button class="btn ghost" :disabled="!missing.length" @click="addMissing">
          🛒 缺的加入购物清单{{ missing.length ? '(' + missing.length + ')' : '' }}
        </button>
        <button class="btn" @click="toggleMenu">{{ inMenu ? '✓ 已在今日菜单' : '+ 加入今日菜单' }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sec-title { font-weight: 700; margin: 14px 0 6px; font-size: 13.5px; }
.ing-grid { display: flex; flex-wrap: wrap; gap: 6px; }
.ing-item {
  border: 1px solid var(--line); border-radius: 8px; padding: 4px 9px; font-size: 12.5px;
}
.ing-item.lack { background: var(--danger-bg); border-color: transparent; color: var(--danger); }
.opt-mark { font-style: normal; color: var(--ink-2); font-size: 10px; margin-left: 3px; }
.lack-mark { font-size: 10px; }
.modal-acts { display: flex; gap: 10px; margin-top: 16px; }
.modal-acts .btn { flex: 1; padding: 11px; }
</style>
