<script setup>
import Meals from './Meals.vue'

defineProps({
  id: Number,
  name: String,
  kalorien: Number,
  protein: Number,
  kohlenhydrate: Number,
  fett: Number
})
</script>

<template>
  <div class="card" style="width: 18rem; margin-bottom: 1rem;">
    <div class="card-body">
      <h5 class="card-title">{{ name }}</h5>
      <p class="card-text">Kalorien: {{ kalorien }} kcal</p>
      <p class="card-text">
        Protein: {{ protein }}g | Kohlenhydrate: {{ kohlenhydrate }}g | Fett: {{ fett }}g
      </p>
      <Meals :food-id="id" />
    </div>
  </div>
</template>