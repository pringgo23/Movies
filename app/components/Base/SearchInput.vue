<script lang="ts" setup>

const props = defineProps({
    modelValue: {
        type: String,
        default: "",
    },
    leftIcon: {
        type: String,
        default: "",
    },
    width: {
        type: String,
        default: "w-full",
    },
    suggestions: {
        type: Array as () => string[],
        default: () => [],
    },
});

const emit = defineEmits<{
    (e: "update:modelValue", value: string): void;
    (e: "select", value: string): void;
}>();

const isOpen = ref(false);
const activeIndex = ref(-1);
const listRef = ref<HTMLUListElement | null>(null);

const filteredSuggestions = computed(() => {
    const query = props.modelValue.trim().toLowerCase();
    if (!query) return [];
    return props.suggestions.filter((item) =>
        item.toLowerCase().includes(query)
    );
});

// Reset sorotan setiap kali hasil filter berubah
watch(filteredSuggestions, () => {
    activeIndex.value = -1;
});

function scrollToActive() {
    const list = listRef.value;
    if (!list || activeIndex.value < 0) return;
    const activeEl = list.children[activeIndex.value] as HTMLElement | undefined;
    activeEl?.scrollIntoView({ block: "nearest" });
}

function onKeydown(event: KeyboardEvent) {
    const total = filteredSuggestions.value.length;
    if (!isOpen.value || total === 0) return;

    if (event.key === "ArrowDown") {
        event.preventDefault();
        activeIndex.value = (activeIndex.value + 1) % total;
        scrollToActive();
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        activeIndex.value = activeIndex.value <= 0 ? total - 1 : activeIndex.value - 1;
        scrollToActive();
    } else if (event.key === "Enter") {
        if (activeIndex.value >= 0 && activeIndex.value < total) {
            event.preventDefault();
            onSelect(filteredSuggestions.value[activeIndex.value]);
        }
    } else if (event.key === "Escape") {
        isOpen.value = false;
        activeIndex.value = -1;
    }
}

function onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    emit("update:modelValue", target.value);
    isOpen.value = true;
}

function onSelect(item: string) {
    emit("update:modelValue", item);
    emit("select", item);
    isOpen.value = false;
    activeIndex.value = -1;
}

function onBlur() {
    setTimeout(() => {
        isOpen.value = false;
        activeIndex.value = -1;
    }, 150);
}
</script>

<template>
    <div class="relative p-3" :class="props.width">
        <div class="relative">
            <div v-if="props.leftIcon"
                class="pointer-events-none absolute inset-y-0 left-3 flex items-center justify-center">
                <NuxtImg :src="props.leftIcon" alt="Search Icon" class="h-6 w-6 object-contain" />
            </div>

            <input type="text" placeholder="Search" :value="props.modelValue" @input="onInput" @keydown="onKeydown"
                @focus="isOpen = true" @blur="onBlur"
                class="w-full rounded-lg border border-gray-600 bg-gray-800 py-2 pr-12 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                :class="props.leftIcon ? 'pl-12' : 'pl-3'" />

            <div id="search-icon"
                class="pointer-events-none absolute inset-y-0 right-3 flex items-center justify-center text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
            </div>
        </div>

        <ul v-if="isOpen && filteredSuggestions.length > 0" ref="listRef"
            class="absolute left-3 right-3 z-20 mt-1 max-h-60 overflow-y-auto rounded-lg border border-gray-700 bg-gray-900 py-1 text-white shadow-lg">
            <li v-for="(item, index) in filteredSuggestions" :key="item" @mouseenter="activeIndex = index"
                @mousedown.prevent="onSelect(item)" class="cursor-pointer px-4 py-2 text-sm transition-colors"
                :class="index === activeIndex ? 'bg-white/15 font-medium text-white' : 'text-gray-200 hover:bg-gray-800'">
                {{ item }}
            </li>
        </ul>
    </div>
</template>