<script setup>
defineProps({
  match: Object // { recipe, coverage, missing, matched, core }
})
defineEmits(['open'])
</script>

<template>
  <div class="card rcard" @click="$emit('open')">
    <div class="r-left">
      <span class="r-emoji">{{ match.recipe.emoji }}</span>
      <div class="r-info">
        <div class="r-name">
          {{ match.recipe.name }}
          <span v-if="match.coverage === 1" class="chip green">食材齐了</span>
          <span v-else-if="match.coverage >= 0.6" class="chip warn">差 {{ match.missing.length }} 样</span>
          <span v-else class="chip gray">缺 {{ match.missing.length }} 样主料</span>
        </div>
        <div class="r-meta">
          ⏱ {{ match.recipe.time }} 分钟 · 难度 {{ '★'.repeat(match.recipe.difficulty) }}
          <span v-if="match.recipe.tags.length" class="r-tags">{{ match.recipe.tags.join(' / ') }}</span>
        </div>
      </div>
    </div>
    <span class="r-arrow">›</span>
  </div>
</template>

<style scoped>
.rcard { display: flex; align-items: center; padding: 12px 14px; cursor: pointer; transition: transform .12s ease; }
.rcard:hover { transform: translateY(-1px); }
.r-left { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
.r-emoji { font-size: 30px; flex: none; }
.r-info { min-width: 0; }
.r-name { font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.r-meta { font-size: 12px; color: var(--ink-2); margin-top: 3px; }
.r-tags { margin-left: 6px; }
.r-arrow { color: #c9c2b6; font-size: 22px; margin-left: 8px; }
</style>
