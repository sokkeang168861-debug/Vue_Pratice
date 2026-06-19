<template>
  <Navigation></Navigation>
  <RouterView></RouterView>
</template>

<script setup lang="ts">
import Navigation from '@/components/Navigation.vue';
import { RouterView } from 'vue-router';
</script>