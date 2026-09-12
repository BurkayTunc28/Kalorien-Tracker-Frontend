<script setup>
defineProps({
  name: String,
  menge: Number,
  kalorien: Number
})
</script>

<template>
  <div style="display:flex; justify-content:space-between; padding:4px 0;">
    <span>{{ name }}</span>
    <span>{{ menge }}g – {{ kalorien }} kcal</span>
  </div>
</template>