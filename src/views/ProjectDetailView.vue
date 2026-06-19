<script setup>
import { useRoute } from "vue-router";
import { projects } from "../data/project";

const route = useRoute();

const project = projects.find(
  p => p.id === Number(route.params.id)
);
</script>

<template>
  <div v-if="project">
    <h1>{{ project.title }}</h1>
    <p>{{ project.description }}</p>
  </div>

  <div v-else>
    <h1>Project Not Found</h1>
  </div>
</template>