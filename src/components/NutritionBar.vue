<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: String,
  unit: String,
  value: Number,
  target: Array
})

const max = computed(function () {
  return Math.max(props.target[1], props.value) * 1.1
})
const fillW = computed(function () {
  return Math.min(props.value / max.value * 100, 100) + '%'
})
const rangeStyle = computed(function () {
  return {
    left: (props.target[0] / max.value * 100) + '%',
    width: ((props.target[1] - props.target[0]) / max.value * 100) + '%'
  }
})
const status = computed(function () {
  if (props.value >= props.target[0] && props.value <= props.target[1]) return 'ok'
  return props.value < props.target[0] ? 'low' : 'high'
})
const text = computed(function () {
  var v = Math.round(props.value * 10) / 10
  return v + ' / ' + props.target[0] + '~' + props.target[1] + props.unit
})
</script>

<template>
  <div class="nutri-row">
    <span class="label">{{ name }}</span>
    <div class="nutri-track">
      <span class="nutri-range" :style="rangeStyle"></span>
      <span class="nutri-fill" :class="status" :style="{ width: fillW }"></span>
    </div>
    <span class="val">{{ text }}</span>
  </div>
</template>
