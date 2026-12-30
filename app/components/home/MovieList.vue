<script lang="ts" setup>
import type { Movie, TmdbMovie, TmdbGenre, TmdbGenreResponse } from "@/types/movies";

const selectedSort = ref("popularity.desc");
const activeGenres = ref<number[]>([28]); // 28 = Action

const movieStore = useMovieStore();
const featuredMovies = ref<Movie[]>([]);
const genres = ref<TmdbGenre[]>([]);
const isLoading = ref(false);

const genreMap = computed<Record<number, string>>(() =>
    Object.fromEntries(genres.value.map((g) => [g.id, g.name]))
);

function mapTmdbToMovie(item: TmdbMovie): Movie {
    const genreNames = (item.genre_ids ?? [])
        .map((id) => genreMap.value[id])
        .filter((name): name is string => Boolean(name))
        .slice(0, 2);

    return {
        id: item.id,
        title: item.title,
        posterUrl: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "/images/no-poster.png",
        rating: typeof item.vote_average === "number" ? item.vote_average : null,
        genre: genreNames.join(", "),
        year: item.release_date ? item.release_date.slice(0, 4) : "-",
    };
}

const page = ref(1);
const loadingButton = ref(true);

async function getFeaturedMovies(append = false, pageNum?: number) {
    loadingButton.value = true;
    try {
        const res = await movieStore.fetchList({
            page: pageNum ?? page.value,
            sortBy: selectedSort.value,
            withGenres: activeGenres.value.join(","),
        });

        const mapped = (res.results ?? []).map(mapTmdbToMovie);

        if (append) {
            const existingIds = new Set(featuredMovies.value.map((m) => m.id));
            const uniqueMovies = mapped.filter((m: Movie) => !existingIds.has(m.id));
            featuredMovies.value.push(...uniqueMovies);
        } else {
            featuredMovies.value = mapped;
        }
        page.value++;
    } catch (error) {
        console.error(error);
    } finally {
        loadingButton.value = false;
    }
}

async function getGenres() {
    isLoading.value = true;
    try {
        const response: TmdbGenreResponse = await movieStore.fetchGenres();
        genres.value = response.genres || [];
    } catch (error) {
        console.error("Error fetching genres:", error);
    } finally {
        isLoading.value = false;
    }
}

watch([selectedSort, activeGenres], () => getFeaturedMovies(false), { deep: true });

onMounted(async () => {
    await getGenres();
    await getFeaturedMovies(false);
});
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
        <div v-if="!isLoading && featuredMovies.length > 0" class="flex gap-16 w-full">
            <HomeFilter v-model:sort-by="selectedSort" v-model:selected-genres="activeGenres" :genres="genres"
                :loading="isLoading" />

            <div class="flex-1">
                <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <HomeMovieCard v-for="movie in featuredMovies" :key="movie.id" :movie="movie" />
                </div>

                <div class="mt-8 flex justify-center">
                    <button type="button" :disabled="loadingButton"
                        class="inline-flex min-w-[140px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E74C3C] px-6 py-2.5 font-semibold text-white transition hover:bg-[#d64132] disabled:cursor-not-allowed disabled:opacity-70"
                        @click="getFeaturedMovies(true, page + 1)">
                        <span v-if="loadingButton"
                            class="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white"
                            role="status" aria-label="Loading more movies" />
                        <span>{{ loadingButton ? "Loading..." : "Load More" }}</span>
                    </button>
                </div>
            </div>
        </div>
        <div v-else class="flex flex-col items-center justify-center min-h-[240px]">
            <div class="h-10 w-10 animate-spin rounded-full border-4 border-white/15 border-t-[#E74C3C]" role="status"
                aria-label="Loading movies" />
            <p class="text-white mt-2">Loading movies...</p>
        </div>

    </div>
</template>

<style lang="">

</style>