<template>
  <RouterView />
</template>

<script setup>
import { seedAll } from './utils/seed'
seedAll()
</script>
