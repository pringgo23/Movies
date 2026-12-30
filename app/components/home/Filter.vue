<script lang="ts" setup>
import BaseSelect, { type SelectOption } from "~/components/Base/Select.vue";
import type { TmdbGenre } from "@/types/movies";

const props = defineProps({
    isLoading: {
        type: Boolean,
        default: false,
    },
    genres: {
        type: Array as PropType<TmdbGenre[]>,
        default: () => [],
    },
})

const sortBy = defineModel<string>("sortBy", { default: "popularity.desc" });
const selectedGenres = defineModel<number[]>("selectedGenres", {
    default: () => [],
});

const sortOptions: SelectOption[] = [
    { label: "Popularity Ascending", value: "popularity.asc" },
    { label: "Popularity Descending", value: "popularity.desc" },
    { label: "Release Date Ascending", value: "primary_release_date.asc" },
    { label: "Release Date Descending", value: "primary_release_date.desc" },
    { label: "Rating Ascending", value: "vote_average.asc" },
    { label: "Rating Descending", value: "vote_average.desc" },
];


function toggleGenre(genreId: number) {
    if (selectedGenres.value.includes(genreId)) {
        selectedGenres.value = selectedGenres.value.filter((id) => id !== genreId);
    } else {
        selectedGenres.value = [...selectedGenres.value, genreId];
    }
}

</script>

<template>
    <aside class="w-full max-w-64 max-h-fit rounded-md text-white" :style="{
        background:
            'linear-gradient(180deg, rgba(14, 23, 35, 1) 0%, rgba(30, 35, 42, 0) 100%)',
    }">
        <!-- Sort Result By -->
        <div class="border-b border-white/10">
            <div class="px-4 py-3.5">
                <h2 class="font-semibold tracking-wide text-white">Sort Result By</h2>
            </div>
            <div class="px-4 pb-5 pt-1">
                <BaseSelect v-model="sortBy" :options="sortOptions" placeholder="Popularity" />
            </div>
        </div>

        <!-- Loading State -->
        <div v-if="isLoading" class="px-4 py-3.5">
            <div class="flex items-center justify-center">
                <span class="animate-spin inline-block h-5 w-5 rounded-full border border-white border-t-2"></span>
            </div>
        </div>

        <!-- Genres -->
        <div v-if="!isLoading">
            <div class="border-b border-white/10 px-4 py-3.5">
                <h2 class="text-xl font-semibold tracking-wide text-white">Genres</h2>
            </div>

            <ul class="py-1">
                <li v-for="genre in genres" :key="genre.id">
                    <label
                        class="flex cursor-pointer items-center justify-between px-4 py-2.5 transition-colors hover:bg-white/[0.04]"
                        :class="selectedGenres.includes(genre.id) ? 'font-medium text-white' : 'text-zinc-300'">
                        <span>{{ genre.name }}</span>

                        <!-- Checkbox di sebelah kanan -->
                        <span class="relative inline-flex items-center">
                            <input type="checkbox" :checked="selectedGenres.includes(genre.id)"
                                @change="toggleGenre(genre.id)" class="peer sr-only" />
                            <span
                                class="flex h-4 w-4 items-center justify-center rounded-[4px] border transition-all duration-150"
                                :class="selectedGenres.includes(genre.id)
                                    ? 'border-[#E74C3C] bg-[#E74C3C] text-white'
                                    : 'border-zinc-400/70 bg-transparent'
                                    ">
                                <svg v-if="selectedGenres.includes(genre.id)" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 16 16" fill="currentColor" class="h-3 w-3">
                                    <path fill-rule="evenodd"
                                        d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                                        clip-rule="evenodd" />
                                </svg>
                            </span>
                        </span>
                    </label>
                </li>
            </ul>
        </div>
    </aside>
</template>