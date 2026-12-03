<script setup>
import { useShoppingList } from '../stores/shoppingList.js'
const list = useShoppingList()
</script>

<template>
  <div class="card" v-if="list.items.length">
    <div style="display:flex;align-items:center">
      <b>🛒 购物清单（{{ list.items.filter(function (i) { return !i.done }).length }} 件待买）</b>
      <button class="btn ghost mini" style="margin-left:auto" @click="list.removeDone()" v-if="list.items.some(function (i) { return i.done })">清掉已买</button>
    </div>
    <div v-for="(item, idx) in list.items" :key="item.name + idx" class="row" :class="{ done: item.done }">
      <label class="check">
        <input type="checkbox" :checked="item.done" @change="list.toggle(idx)">
        <span class="box">{{ item.done ? '✓' : '' }}</span>
      </label>
      <span class="name">{{ item.name }}</span>
      <button class="del" @click="list.remove(idx)">🗑</button>
    </div>
    <button class="btn ghost mini" style="margin-top:10px" @click="list.clear()">清空清单</button>
  </div>
  <div v-else class="card empty">
    <div class="big">🛒</div>
    清单空着呢。打开菜谱详情，点<br>「缺的加入购物清单」就会自动汇总到这里，<br>同一食材多道菜共用，不会重复买。
  </div>
</template>

<style scoped>
.row {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 2px; border-bottom: 1px dashed var(--line); font-size: 14px;
}
.row.done { opacity: .5; }
.row.done .name { text-decoration: line-through; }
.check { position: relative; width: 20px; height: 20px; flex: none; }
.check input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.check .box {
  position: absolute; inset: 0; border: 1.5px solid var(--line); border-radius: 6px;
  display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--green);
  pointer-events: none;
}
.check input:checked + .box { border-color: var(--green); background: var(--green-bg); }
.name { flex: 1; }
.del { border: none; background: transparent; font-size: 15px; opacity: .5; }
.del:hover { opacity: 1; }
</style>
