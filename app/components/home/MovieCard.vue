<script setup lang="ts">
import type { Movie } from "@/types/movies";


defineProps<{
    movie: Movie
}>()

const emit = defineEmits<{
    view: [movie: Movie]
    add: [movie: Movie]
}>()
</script>

<template>
    <div class="group relative w-[220px]">
        <!-- Container Poster + Overlay Hover -->
        <div class="relative aspect-[2/3] overflow-hidden bg-[#141821]">
            <img :src="movie.posterUrl" :alt="movie.title"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />

            <!-- Badge Rating Pojok (hilang saat hover agar tidak dobel) -->
            <span
                class="absolute top-0 right-0 bg-slate-900/90 px-2 py-1 text-sm font-bold text-white transition-opacity duration-200 group-focus-within:opacity-0 group-hover:opacity-0">
                {{ movie.rating.toFixed(1) }}
            </span>

            <!-- Overlay Hover Menimpa Poster -->
            <div
                class="pointer-events-none absolute inset-0 flex flex-col items-center justify-between bg-[#050505]/70 px-4 py-6 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 ease-out group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100">
                <div class="flex items-center gap-2 text-[26px] font-bold">
                    <span class="text-[#f5b800]">★</span>
                    <span>{{ movie.rating.toFixed(1) }}</span>
                </div>

                <p class="text-center text-[17px] font-semibold text-gray-200">
                    {{ movie.genre }}
                </p>

                <div class="flex w-full max-w-[145px] flex-col gap-2.5">
                    <button type="button"
                        class="w-full cursor-pointer rounded-full bg-[#ff0000] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white transition hover:bg-[#e00000]"
                        @click="emit('view', movie)">
                        VIEW
                    </button>
                    <button type="button"
                        class="w-full cursor-pointer rounded-full border border-gray-400 bg-[#0b0b0b] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white transition hover:border-white"
                        @click="emit('add', movie)">
                        ADD
                    </button>
                </div>
            </div>
        </div>

        <!-- Judul & Tahun tetap terlihat di bawah -->
        <div class="mt-2.5">
            <h3 class="text-[15px] leading-snug font-semibold text-gray-100">
                {{ movie.title }}
            </h3>
            <span class="mt-0.5 block text-[13px] text-gray-500">{{ movie.year }}</span>
        </div>
    </div>
</template>