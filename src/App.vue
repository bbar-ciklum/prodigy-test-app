<script setup lang="ts">
</script>

<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link> |
      <router-link to="/contact">Contact</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style scoped>
nav {
  padding: 1rem;
}
nav a {
  margin: 0 0.5rem;
  color: #42b883;
  text-decoration: none;
  font-weight: bold;
}
nav a.router-link-active {
  color: #fff;
}
</style>
