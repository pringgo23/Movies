<script lang="ts" setup>
import { ref } from "vue";
import HomeCarousel from "~/components/home/Carousel.vue";
import type { MovieSlide } from "@/types/movies";


const featuredMovies = ref<MovieSlide[]>([
    {
        id: 1,
        title: "Space Sweepers",
        poster: "https://image.tmdb.org/t/p/w500/p9y5w2v3v2P3K3m1.jpg",
        rating: 7.3,
        year: 2021,
        genre: "Sci-Fi",
        description:
            "When the crew of a space junk collector ship called The Victory discovers a humanoid robot named Dorothy that's known to be a weapon of mass destruction, they get involved in a risky business deal which puts their lives at stake.",
    },
    {
        id: 2,
        title: "Dune: Part Two",
        poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        rating: 8.5,
        year: 2024,
        genre: "Sci-Fi • Adventure",
        description:
            "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family, facing a choice between the love of his life and the fate of the universe.",
    },
    {
        id: 3,
        title: "Interstellar",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        rating: 8.7,
        year: 2014,
        genre: "Sci-Fi • Drama",
        description:
            "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth faces famine and ecological collapse.",
    },
]);
</script>

<template>
    <main class="min-h-screen bg-[#1E232B] px-4">
        <HomeCarousel :slides="featuredMovies" :interval="4000" />

        <section class="relative mt-4 pb-32">
            <!-- Backdrop / panel gelap di bagian atas section -->
            <div class="h-[300px] w-full rounded-md bg-white/5" />

            <!-- Masuk ke normal flow agar mendorong <HomeFooter /> ke bawah -->
            <div class="relative z-10 -mt-[188px] px-4 sm:px-6">
                <HomeMovieList />
            </div>
        </section>

        <HomeFooter />
    </main>
</template>