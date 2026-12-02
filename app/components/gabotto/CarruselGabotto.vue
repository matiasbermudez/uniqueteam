
<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, FreeMode } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/free-mode'

const modules = [Autoplay, FreeMode]

const pages = [
  '/carruseltest.webp',
  '/carruseltest.webp',
  '/carruseltest.webp',
  '/carruseltest.webp',
  '/carruseltest.webp',
  '/carruseltest.webp',
  '/carruseltest.webp',
  '/carruseltest.webp',
]
</script>

<template>
  <section class="pages-section">
    <Swiper
      :modules="modules"
      :slides-per-view="'auto'"
      :space-between="32"
      :loop="true"
      
      :speed="5000"
      :free-mode="{
        enabled: true,
        momentum: false
      }"
      :autoplay="{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }"
      :grab-cursor="true"
    >
      <SwiperSlide
        v-for="(page, index) in pages"
        :key="index"
        class="page-slide"
      >
        <NuxtImg
          :src="page"
          :alt="`Página ${index + 1}`"
        />
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<style scoped>
.pages-section {
  width: 100%;
  overflow: hidden;
  background: var(--color-unique-negro);
  padding: 4.813rem 0;
}

.page-slide {
  width: 12.563rem;
  height: 23.5rem;
  flex-shrink: 0;
}

.page-slide img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 10px;
}

/* Movimiento constante */
:deep(.swiper-wrapper) {
  transition-timing-function: linear !important;
}
@media (min-width: 1024px) {
  .page-slide {
    width: 17.625rem;   
    height: 33rem;      
  }
  .pages-section {
    padding: 7rem 0;
    background: #32CD32;
  }
}
</style>
