<!-- Button.vue -->
<template>
  <button type="button" class="btn" @click="$emit('click')">
    {{ text }}
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
defineProps<{ text?: string }>()
defineEmits<{ (e: 'click'): void }>()
</script>