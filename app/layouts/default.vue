<script setup lang="ts">
    import FooterComp from '~/components/layout/FooterComp.vue'; 
    
</script>
<template>
  <div >

    <main >
      <slot />
    </main>

    <FooterComp />
  </div>
</template>
