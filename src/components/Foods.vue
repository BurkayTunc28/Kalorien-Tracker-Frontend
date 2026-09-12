<script setup>
import { ref, onMounted } from 'vue'
import FoodItem from './FoodItem.vue'

const foods = ref([])

onMounted(async () => {
  const response = await axios.get('/foods/')
  foods.value = response.data
})
</script>

<template>
  <div>
    <h2>Lebensmittel</h2>
    <div class="d-flex flex-wrap gap-3">
      <FoodItem
        v-for="food in foods"
        :key="food.id"
        :id="food.id"
        :name="food.name"
        :kalorien="food.kalorien"
        :protein="food.protein"
        :kohlenhydrate="food.kohlenhydrate"
        :fett="food.fett"
      />
    </div>
  </div>
</template>