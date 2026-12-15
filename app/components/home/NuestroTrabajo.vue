<script setup lang="ts">

import NuestroTrabajoDesktop from "./NuestroTrabajoDesktop.vue";
import NuestroTrabajoMovil from "./NuestroTrabajoMovil.vue";
</script>

<template>
  <NuestroTrabajoDesktop class="hidden md:block" />
  <NuestroTrabajoMovil class="md:hidden" />
</template>
