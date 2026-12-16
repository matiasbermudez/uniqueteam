<script setup lang="ts">
const images = [
  '/gridprueba/gridprueba1.webp',
  '/gridprueba/gridprueba2.webp',
  '/gridprueba/gridprueba3.webp',
  '/gridprueba/gridprueba4.webp',
  '/gridprueba/gridprueba5.webp',
]
</script>

<template>
  <div class="parent">
    <div
      v-for="(src, i) in images"
      :key="i"
      :class="`div${i + 1}`"
    >
      <NuxtImg
        :src="src"
        :alt="`Imagen ${i + 1}`"
        format="webp"
        loading="lazy"
        class="img"
      />
    </div>
  </div>
</template>

<style scoped>
.parent {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  grid-template-rows: repeat(9, 1fr);
  gap: 8px;
  width: 100%;      
  height: 100%;
}
.parent > div {
  overflow: hidden;     
  
}

.img {
  width: 100%;
  height: 100%;
  object-fit: cover;     
}


.div1 {
  grid-column: 1 / 7;
  grid-row: 1 / 7;
}


.div2 {
  grid-column: 7 / 11;
  grid-row: 1 / 4;
}


.div3 {
  grid-column: 7 / 11;
  grid-row: 4 / 7;
}


.div4 {
  grid-column: 1 / 5;
  grid-row: 7 / 10;
}


.div5 {
  grid-column: 5 / 11;
  grid-row: 7 / 10;
}

.div1, .div2, .div3, .div4, .div5 {
  background-color: #33cc33;
}
.div1:hover, .div2:hover, .div3:hover, .div4:hover, .div5:hover {
  transform: scale(1.01);
  transition: transform 0.3s ease;
}
</style>