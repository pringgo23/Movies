<script lang="ts" setup>
import type { Movie } from "@/types/movies";

const selectedSort = ref("popularity");
const activeGenres = ref<string[]>(["Action"]);

const featuredMovies = ref<Movie[]>([
    {
        id: 1,
        title: "Dune: Part Two",
        posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        rating: 8.5,
        year: 2024,
        genre: "Sci-Fi • Adventure"
    },
    {
        id: 2,
        title: "Interstellar",
        posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        rating: 8.7,
        year: 2014,
        genre: "Sci-Fi • Drama",
    },
    {
        id: 3,
        title: "Dune: Part Two",
        posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        rating: 8.5,
        year: 2024,
        genre: "Sci-Fi • Adventure",
    },
    {
        id: 4,
        title: "Space Sweepers",
        posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        rating: 7.3,
        year: 2021,
        genre: "Sci-Fi",
    },
    {
        id: 5,
        title: "Dune: Part Two",
        posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        rating: 8.5,
        year: 2024,
        genre: "Sci-Fi • Adventure",
    },
]);

</script>

<template>
    <div class="w-full px-32">
        <div class="flex justify-between">
            <div>
                <div class="bg-[#E74C3C] w-28 h-2 rounded-md"></div>
                <h2 class="text-2xl font-bold text-white my-4">Discover Movies</h2>
            </div>
            <div class="flex items-center gap-3">
                <h2 class="font-bold text-white my-4">My Movies</h2>
                <p class="text-white text-sm bg-white/10 px-4 py-0.5 rounded-xl">2 Movies</p>
            </div>
        </div>
        <div class="flex gap-16 w-full">
            <HomeFilter v-model:sort-by="selectedSort" v-model:selected-genres="activeGenres" />

            <div class="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <HomeMovieCard v-for="movie in featuredMovies" :key="movie.id" :movie="movie" />
            </div>
        </div>
    </div>
</template>

<style lang="">

</style>