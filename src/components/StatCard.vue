<template>
  <div class="bg-white rounded-lg border border-gray-200 p-5">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-gray-500">{{ label }}</p>
        <p class="text-3xl font-bold text-gray-800 mt-1">{{ value }}</p>
        <p v-if="sub" class="text-xs text-gray-400 mt-1">{{ sub }}</p>
      </div>
      <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
        <i :class="[icon, 'text-primary text-xl']"></i>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['label', 'value', 'icon', 'sub'])
</script>
