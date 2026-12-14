<script lang="ts" setup>

const router = useRouter()

const searchQuery = ref("");

const movieSuggestions = ref(["Movie 1", "Movie 2", "Movie 3"]);
const MenuItem = ref([{
    name: "Categories",
    link: "/categories",
    icon: true,
},
{
    name: "Movies",
    link: "/movies",
    icon: false,
},
{
    name: "TV Shows",
    link: "/tv-shows",
    icon: false,
},
{
    name: "Login",
    link: "/login",
    icon: false,
}
]);

const handleSelect = (item: string) => {
    searchQuery.value = item;
};

const handleNavigate = (link: string) => {
    router.push(link);
}

</script>

<template>
    <div class="px-4 py-2 flex items-center justify-center border-b border-white/5 bg-[#272D38] text-white gap-4">
        <div id="logo" class="text-lg font-bold">
            <NuxtImg src="/images/logo-image.svg" alt="Logo" class="w-28 cursor-pointer" @click="router.push('/')" />
        </div>
        <BaseSearchInput v-model="searchQuery" :suggestions="movieSuggestions" left-icon="/images/movie-placeholder.svg"
            @select="handleSelect" width="w-1/3" />
        <div id="menu">
            <ul class="flex gap-4 items-center">
                <li v-for="item in MenuItem" :key="item.name"
                    class="cursor-pointer select-none rounded-lg px-4 py-2 text-center transition-all duration-150 hover:bg-white/10 active:scale-95 active:bg-white/20 "
                    :class="item.icon ? 'flex justify-center items-center gap-2' : ''"
                    @click="handleNavigate(item.link)">
                    <div v-if="item.icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                        </svg>
                    </div>

                    {{ item.name }}
                </li>
            </ul>
        </div>
    </div>
</template>

<style>

</style>
