<script setup lang="ts"></script>

<template>
  <article class="relative min-h-[51rem] degrade-blanco-naranja px-[var(--padding-x)] md:h-[170vh]">
    <div class="flex flex-col gap-5 py-[2.148rem] md:text-center md:gap-[2.25rem] lg:pb-[4.625rem]">
      <div
        class="font-extrabold text-[2.75rem] leading-[2.8rem] tracking-[-0.05em] md:hidden "
      >
        <h2>Diseño y</h2>
        <h2>desarrollo</h2>
        <h2>de productos</h2>
        <h2>digitales</h2>
      </div>
      <div class="text-[1rem] font-medium leading-[1.25] tracking-normal md:hidden">
        <p>Diseñamos y desarrollamos productos</p>
        <p>digitales y sitios web para empresas que</p>
        <p>buscan ir más allá de lo convencional.</p>
      </div>
      <!-- DESKTOP -->
      <div
        class="font-extrabold text-[4.063rem] leading-[4.063rem] hidden md:block pt-[5.375rem]  "
      >
        <h2>Diseño y desarrollo</h2>
        <h2>de productos digitales</h2>
      </div>
      
      <div class="text-[1.25rem] font-medium leading-[1.25] tracking-normal hidden md:block">
        <p>Diseñamos y desarrollamos productos digitales y sitios web para</p>
        <p>empresas que buscan ir más allá de lo convencional.</p>
        
      </div>
    </div>
    <div class="px-[var(--padding-x)] lg:px-[var(--padding-x-desktop)]  lg:w-[70rem] flex items-center mx-auto">
      <NuxtImg
        src="/home-hero.webp"
        alt="Hero imagen presentación"
        class="block aspect-square w-full object-cover   "
      />
    </div>
  </article>
</template>
