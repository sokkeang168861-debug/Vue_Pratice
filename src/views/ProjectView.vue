<script setup>
import { projects } from "../data/project";
</script>

<template>
  <div>
    <h1>My Projects</h1>

    <ul>
      <li v-for="project in projects" :key="project.id">
        <router-link :to="`/projects/${project.id}`">
          {{ project.title }}
        </router-link>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
div {
  max-width: 800px;
  margin: 60px auto;
  padding: 20px;
  font-family: Arial, Helvetica, sans-serif;
  color: #333;
}

h1 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 30px;
  color: #1f2937;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 12px;
}

a {
  display: block;
  padding: 12px 16px;
  background: #ffffff;
  border-radius: 10px;
  text-decoration: none;
  color: #2563eb;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}


</style>