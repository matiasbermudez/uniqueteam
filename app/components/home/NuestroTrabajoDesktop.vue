<script setup lang="ts">
import { uniqueTrabajos } from "@/assets/constants";
</script>

<template>
  <section class="bg-[#08090a] text-white py-[10rem] ">
    <header class="flex justify-between border-b border-white/25 py-16 mx-[var(--padding-x-desktop)] ">
      <span class="text-[1rem] font-extrabold uppercase">Nuestro trabajo</span>
      <h2 class="text-right text-[1.5rem] text-semibold">
        Proyectos que ya pusimos<br />en funcionamiento
      </h2>
    </header>

    <ul >
      
      <li
        v-for="proyecto in uniqueTrabajos"
        :key="proyecto.titulo"
        :style="{ '--project-color': proyecto.color }"
        class="group   pt-[5.563rem] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--project-color)] focus-within:bg-[var(--project-color)] motion-reduce:transition-none"
      >
      <div class="px-[var(--padding-x-desktop)] "> 
        <!--Col 1-->
        <div class="grid grid-cols-1 gap-8 pt-12 md:grid-cols-[1.2fr_2fr_1fr] border-b border-white/25 hover:border-none">
          <div class="flex flex-col items-start">
            <h3 class="text-[1.75rem] font-extrabold leading-tight">
              {{ proyecto.titulo }}
            </h3>

            <div
              class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] motion-reduce:transition-none"
            >
              <div class="min-h-0 overflow-hidden">
                <NuxtLink
                  :to="proyecto.link"
                  class="pt-[5.5rem] inline-block border-b border-current text-[1.25rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:delay-150 group-focus-within:opacity-100"
                >
                  Ver proyecto →
                </NuxtLink>
              </div>
            </div>
          </div>
          <!--Col 2-->
          <div class="flex flex-col gap-4">
            <p class="max-w-md text-[1rem] leading-relaxed flex mx-auto">
              {{ proyecto.descripcion }}
            </p>
            <div
              class="h-0 overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-[25rem] group-focus-within:h-[25rem] motion-reduce:transition-none"
            >
              <div
                class="flex h-full min-h-0 items-center justify-center overflow-hidden py-8"
              >
                <NuxtImg
                  :src="proyecto.imagen"
                  alt=""
                  loading="lazy"
                  class="h-full w-auto max-w-full rounded-xl object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:delay-150 group-focus-within:opacity-100"
                />
              </div>
            </div>
          </div>
          <!--Col 3-->
          <div class="flex flex-col gap-0.5 text-[0.875rem] pl-[3rem] pb-[5.563rem]">
            <span v-for="tag in proyecto.tecnologias" :key="tag">{{
              tag
            }}</span>
            <span class="pt-3">{{ proyecto.ubicacion }}</span>
          </div>
        </div>
        </div>
      </li>
    </ul>
    
    
  </section>
</template>
