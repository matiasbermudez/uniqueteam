<script setup lang="ts">
import { pasosHome } from "~/assets/constants";
</script>
<template>
  <article
    class="relative z-10 -mt-8 rounded-t-[2rem] bg-unique-blanco px-[var(--padding-x)] md:px-[var(--padding-x-tablet)] lg:px-[var(--padding-x-desktop)] py-16 md:rounded-t-[5rem] md:-mt-18 md:pb-[18rem]"
  >
    <div
      class="text-unique-negro flex flex-col gap-[1.375rem] md:flex-row md:justify-between md:pt-[10rem]"
    >
      <h2 class="font-jakarta text-[1rem] font-extrabold">CÓMO TRABAJAMOS</h2>
      <p
        class="font-jakarta text-[0.90rem] font-medium pr-[0.9rem] md:text-[1.5rem] md:font-semibold"
      >
        Transformamos empresas a través de la innovación en el diseño y
        tecnología
      </p>
    </div>

    <article
      class="px-[1.063rem] py-[2rem] md:flex md:justify-center md:align-center md:mx-auto md:py-0 md:pt-[7.5rem] md:px-[4.25rem]"
    >
      <p
        class="text-[1.5rem] font-medium text-unique-naranja leading-[1.15] tracking-normal md:text-center md:text-[1.75rem] md:font-medium md:leading-[2.5rem]"
      >
        Entendemos tu negocio, definimos prioridades y trabajamos por etapas.
        Mantenemos una comunicación cercana para que sepas qué estamos haciendo
        y podamos tomar decisiones juntos. Combinamos tu experiencia con nuestra
        mirada en diseño y tecnología para construir una solución que responda a
        tus necesidades y haga evolucionar tu negocio.
      </p>
    </article>

    <div class="flex flex-col px-[1.063rem] md:hidden">
      <article class="py-[2rem] flex flex-col">
        <p
          class="text-[0.875rem] font-extrabold text-unique-naranja md:text-[2.5rem]"
        >
          01
        </p>
        <h3 class="text-[1rem] font-extrabold pb-[0.5rem] md:text-[2.5rem]">
          Organización clara
        </h3>
        <p
          class="text-[1rem] font-medium leading-[1.25] tracking-normal md:text-[1.25rem]"
        >
          Nos aseguramos de que cada etapa del proyecto esté alineada con los
          objetivos del cliente, fomentando la colaboración y la transparencia
          en todo momento.
        </p>
      </article>
      <article class="py-[2rem] flex flex-col">
        <p
          class="text-[0.875rem] font-extrabold text-unique-naranja md:text-[2.5rem]"
        >
          02
        </p>
        <h3 class="text-[1rem] font-extrabold pb-[0.5rem] md:text-[2.5rem]">
          Comunicación constante
        </h3>
        <p
          class="text-[1rem] font-medium leading-[1.25] tracking-normal md:text-[1.25rem]"
        >
          Mantenemos un contacto directo durante todo el proceso para compartir
          avances, resolver dudad y tomar decisiones. Mantenemos un contacto
          directo durante todo el proceso.
        </p>
      </article>
      <article class="pt-[2rem] pb-[8.5rem] flex flex-col">
        <p
          class="text-[0.875rem] font-extrabold text-unique-naranja md:text-[2.5rem]"
        >
          03
        </p>
        <h3 class="text-[1rem] font-extrabold pb-[0.5rem] md:text-[2.5rem]">
          Trabajo Coordinado
        </h3>
        <p
          class="text-[1rem] font-medium leading-[1.25] tracking-normal md:text-[1.25rem]"
        >
          Diseño y desarrollo trabajan conectados, evitando que la propuesta
          visual y el funcionamiento avancen por caminos separados. Diseño y
          desarrollo trabajan conectados, evitando que la propuesta visual y el
          funcionamiento avancen por caminos separados.
        </p>
      </article>
    </div>

    <div
      class="md:flex flex-col gap-[8.125rem] px-[1.063rem] md:pt-[11rem] lg:max-w-[40.875rem] hidden"
    >
      <article
        v-for="pasos in pasosHome"
        :key="pasos.numero"
        class="relative py-[2rem] flex flex-col"
      >
        <!-- Número grande de fondo -->
        <span
          aria-hidden="true"
          class="absolute left-[-3rem] top-[0rem] z-0 select-none leading-none  font-light italic text-unique-naranja text-[8.5rem]"
        >
          {{ pasos.numero }}
        </span>

        <!-- Título con línea naranja -->
        <h3
          class="relative z-10 mt-[2.5rem]  border-b-2 border-unique-naranja pb-[0.25rem]  font-extrabold md:mt-[3.5rem] md:text-[1.5rem]"
        >
          {{ pasos.titulo }}
        </h3>

        <p
          class="relative z-10 pt-[0.5rem]  font-medium leading-[1.125rem] tracking-normal md:text-[1rem]"
        >
          {{ pasos.descripcion }}
        </p>
      </article>
    </div>
  </article>
</template>
