<script lang="ts" setup>
import { ref } from "vue";
import HomeCarousel from "~/components/home/Carousel.vue";
import type { ResponseTopMovies, TmdbMovie } from "@/types/movies";

const movieStore = useMovieStore();

const topMovies = ref<TmdbMovie[]>([]);
const isLoading = ref(false);

async function getTopMovies() {
    isLoading.value = true;
    try {
        const response: ResponseTopMovies = await movieStore.fetchTopMovies(1);
        topMovies.value = response.results.slice(0, 5);
    } catch (error) {
        console.error("Error fetching top movies:", error);
    } finally {
        isLoading.value = false;
    }
}

onMounted(() => {
    getTopMovies();
});



</script>

<template>
    <main class="min-h-screen bg-[#1E232B] px-4">
        <HomeCarousel :slides="topMovies" :interval="4000" />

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