<script setup lang="ts">
</script>

<template>
  <main>
    <h1>Prodigy Test App</h1>
    <p>Welcome to the test application for the Prodigy SDLC pipeline.</p>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link>
    </nav>
    <router-view />
  </main>
</template>
