<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const name = ref('')
const kalorien = ref(0)
const protein = ref(0)
const kohlenhydrate = ref(0)
const fett = ref(0)
const menge_gramm = ref(100)
const errorMessage = ref('')

async function handleSubmit() {
  errorMessage.value = ''
  try {
    await axios.post('/foods/', {
      name: name.value,
      kalorien: kalorien.value,
      protein: protein.value,
      kohlenhydrate: kohlenhydrate.value,
      fett: fett.value,
      menge_gramm: menge_gramm.value
    })
    router.push('/')
  } catch (error) {
    if (error.response && error.response.status === 401) {
      errorMessage.value = 'Bitte zuerst einloggen.'
    } else {
      errorMessage.value = 'Etwas ist schiefgelaufen.'
    }
  }
}
</script>

<template>
  <div>
    <h2>Neues Lebensmittel</h2>
    <p v-if="errorMessage" class="text-danger">{{ errorMessage }}</p>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input type="text" class="form-control" v-model="name" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Menge (g)</label>
        <input type="number" class="form-control" v-model.number="menge_gramm" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Kalorien</label>
        <input type="number" class="form-control" v-model.number="kalorien" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Protein</label>
        <input type="number" class="form-control" v-model.number="protein" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Kohlenhydrate</label>
        <input type="number" class="form-control" v-model.number="kohlenhydrate" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Fett</label>
        <input type="number" class="form-control" v-model.number="fett" required />
      </div>
      <button type="submit" class="btn btn-primary">Speichern</button>
    </form>
  </div>
</template>