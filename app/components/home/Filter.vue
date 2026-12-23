<script lang="ts" setup>
import BaseSelect, { type SelectOption } from "~/components/Base/Select.vue";

const sortBy = defineModel<string>("sortBy", { default: "popularity_desc" });
const selectedGenres = defineModel<string[]>("selectedGenres", {
    default: () => [],
});

const sortOptions: SelectOption[] = [
    { label: "Popularity Ascending", value: "popularity_asc" },
    { label: "Popularity Descending", value: "popularity_desc" },
    { label: "Release Date Ascending", value: "release_asc" },
    { label: "Release Date Descending", value: "release_desc" },
    { label: "Rating Ascending", value: "rating_asc" },
    { label: "Rating Descending", value: "rating_desc" },
];

const genres = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "History",
    "Horror",
];

function toggleGenre(genre: string) {
    if (selectedGenres.value.includes(genre)) {
        selectedGenres.value = selectedGenres.value.filter((item) => item !== genre);
    } else {
        selectedGenres.value = [...selectedGenres.value, genre];
    }
}
</script>

<template>
    <aside class="w-full max-w-64 rounded-md text-white" :style="{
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

        <!-- Genres -->
        <div>
            <div class="border-b border-white/10 px-4 py-3.5">
                <h2 class="text-xl font-semibold tracking-wide text-white">Genres</h2>
            </div>

            <ul class="py-1">
                <li v-for="genre in genres" :key="genre">
                    <label
                        class="flex cursor-pointer items-center justify-between px-4 py-2.5 transition-colors hover:bg-white/[0.04]"
                        :class="selectedGenres.includes(genre) ? 'font-medium text-white' : 'text-zinc-300'">
                        <span>{{ genre }}</span>

                        <!-- Checkbox di sebelah kanan -->
                        <span class="relative inline-flex items-center">
                            <input type="checkbox" :checked="selectedGenres.includes(genre)"
                                @change="toggleGenre(genre)" class="peer sr-only" />
                            <span
                                class="flex h-4 w-4 items-center justify-center rounded-[4px] border transition-all duration-150"
                                :class="selectedGenres.includes(genre)
                                    ? 'border-[#E74C3C] bg-[#E74C3C] text-white'
                                    : 'border-zinc-400/70 bg-transparent'
                                    ">
                                <svg v-if="selectedGenres.includes(genre)" xmlns="http://www.w3.org/2000/svg"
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