<script setup lang="ts">
import { homeServicios } from "~/assets/constants";
import CardServicios from "~/components/utilities/CardServicios.vue";
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const activeIndex = ref(0);
const sectionRef = ref<HTMLElement | null>(null);
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: "top top",
    end: `+=${homeServicios.length * 500}`,
    pin: true,
    scrub: true,

    onUpdate: (self) => {
      const index = Math.round(self.progress * (homeServicios.length - 1));

      activeIndex.value = index;
    },
  });
});
</script>

<template>
  <section
    ref="sectionRef"
    class="relative z-10 -mt-6 rounded-t-[2rem] bg-unique-blanco px-[var(--padding-x)] py-16 md:rounded-t-[5rem] md:rounded-b-[5rem] md:-mt-16 md:py-[6.25rem]  md:px-0"
  >
    <div class="md:flex md:justify-between md:px-[var(--padding-x-tablet)] lg:px-[var(--padding-x-desktop)] md:pb-[6.188rem] lg:pt-[13.25rem]">
      <h2 class="font-jakarta text-[1rem] font-extrabold text-unique-negro">
        QUÉ HACEMOS
      </h2>

      <div
        class="mt-5 font-jakarta font-medium text-[0.90rem] text-unique-negro md:hidden"
      >
        <p>Combinamos diseño, desarrollo y tecnología</p>
        <p>para construir productos útiles, funcionales y</p>
        <p>preparados para evolucionar.</p>
      </div>
      <div class="hidden md:block text-[1.25rem] font-semibold leading-[1.563rem] ">
        <p class="m-0">Partimos del diseño y desarrollo de tu sitio para construir una base digital que  </p>
        <p class="m-0">pueda conectarse, mejorar y crecer con tu negocio</p>
      </div>
    </div>

    <ul class="flex flex-col gap-[1rem] mt-[3.18rem] px-[var(--padding-x)] mid:px-[var(--padding-x-tablet)]  lg:px-[var(--padding-x-desktop)]  ">
      <li v-for="(servicio, index) in homeServicios" :key="index" class="px-0 lg:px-[4.188rem]">
        <CardServicios
          :title="servicio.title"
          :description="servicio.description"
          :isOpen="activeIndex === index"
        />
      </li>
    </ul>

  </section>
</template>
