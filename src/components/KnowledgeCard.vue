<script setup>
defineProps({
  rule: Object // { type: caution|safety|myth, title, text }
})
const MAP = {
  caution: { icon: '⚠️', cls: 'warn' },
  safety: { icon: '🚨', cls: 'danger' },
  myth: { icon: '🧐', cls: 'info' }
}
</script>

<template>
  <div class="know" :class="MAP[rule.type].cls">
    <div class="k-title">{{ MAP[rule.type].icon }} {{ rule.title }}</div>
    <div class="k-text">{{ rule.text }}</div>
  </div>
</template>

<style scoped>
.know { border-radius: 12px; padding: 11px 13px; margin-bottom: 9px; font-size: 12.5px; }
.know.warn { background: var(--warn-bg); color: #8a6100; }
.know.danger { background: var(--danger-bg); color: #a83d2c; }
.know.info { background: var(--info-bg); color: #2b5cc0; }
.k-title { font-weight: 700; margin-bottom: 4px; }
.k-text { line-height: 1.6; }
</style>
