<template>
  <div class="about">
    <h1>subapp-b</h1>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, onActivated, onDeactivated } from "vue";

onMounted(() => {
  console.log("subapp-b about mounted");
});
onActivated(() => {
  console.log("subapp-b about activated");
});
onDeactivated(() => {
  console.log("subapp-b about deactivated");
});
onUnmounted(() => {
  console.log("subapp-b about unmounted");
});
</script>
