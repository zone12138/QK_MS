<template>
  <div class="about">
    <h1>subapp-a</h1>
    <img :src="require('../assets/scene.jpeg')" alt="">
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, onActivated, onDeactivated } from "vue";
onMounted(() => {
  console.log("subapp-a about mounted", window, document);

  const div = document.createElement("div");
  div.classList.add("about");
  div.innerHTML = "<h1>subapp-a</h1>";
  document.body.appendChild(div);
});
onActivated(() => {
  console.log("subapp-a about activated");
});
onDeactivated(() => {
  console.log("subapp-a about deactivated");
});
onUnmounted(() => {
  console.log("subapp-a about unmounted");
});
</script>