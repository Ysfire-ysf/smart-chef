<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

<template>
  <div class="topbar">
    <h1>{{ route.meta.title || '食慧' }}</h1>
    <span class="desc">🍳 看着冰箱做饭，营养不凑合</span>
  </div>
  <main class="page">
    <router-view />
  </main>
  <nav class="tabbar">
    <router-link to="/cook"><span class="ic">🍳</span>今日吃啥</router-link>
    <router-link to="/fridge"><span class="ic">🧊</span>我的冰箱</router-link>
    <router-link to="/recipes"><span class="ic">📖</span>菜谱库</router-link>
    <router-link to="/list"><span class="ic">🛒</span>购物清单</router-link>
  </nav>
</template>
