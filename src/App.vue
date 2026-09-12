<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="container py-4">
    <nav class="navbar navbar-expand-lg bg-body-tertiary mb-4 rounded">
      <div class="container-fluid">
        <RouterLink class="navbar-brand" to="/">Kalorien-Tracker</RouterLink>
        <div class="navbar-nav">
          <RouterLink class="nav-link" to="/">Lebensmittel</RouterLink>
          <RouterLink class="nav-link" to="/login">Login</RouterLink>
          <RouterLink class="nav-link" to="/foods/new">Neues Lebensmittel</RouterLink>
        </div>
      </div>
    </nav>
    

    <RouterView />
  </div>
</template>