<script setup>
import { ref, onMounted } from 'vue'
import Meal from './Meal.vue'

const props = defineProps({
  foodId: Number
})

const meals = ref([])

onMounted(async () => {
  const response = await axios.get('/meals/', {
    params: { food_id: props.foodId }
  })
  meals.value = response.data
})
</script>

<template>
  <div v-if="meals.length" style="margin-top:8px; margin-left:16px; border-left:2px solid #ccc; padding-left:10px;">
    <Meal
      v-for="meal in meals"
      :key="meal.id"
      :name="meal.name"
      :menge="meal.menge"
      :kalorien="meal.kalorien"
    />
  </div>
</template>