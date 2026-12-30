<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import type { TmdbMovie } from "@/types/movies";



const props = withDefaults(
    defineProps<{
        slides: TmdbMovie[];
        interval?: number;
    }>(),
    {
        interval: 3500,
    }
);

const stepIndex = ref(0);
const isTransitionEnabled = ref(true);
const isResetting = ref(false);

const viewportRef = ref<HTMLElement | null>(null);
const slideRefs = ref<(HTMLElement | null)[]>([]);
const translatePx = ref(0);

let timer: ReturnType<typeof setInterval> | null = null;
let resetTimeout: ReturnType<typeof setTimeout> | null = null;

const extendedSlides = computed<TmdbMovie[]>(() => {
    if (props.slides.length === 0) return [];
    return [...props.slides, ...props.slides, ...props.slides];
});

const baseOffset = computed(() => props.slides.length);
const trackIndex = computed(() => baseOffset.value + stepIndex.value);

const activeSlideIndex = computed(() => {
    if (props.slides.length === 0) return 0;
    return stepIndex.value % props.slides.length;
});

function updateCenterPosition() {
    const viewport = viewportRef.value;
    const activeSlide = slideRefs.value[trackIndex.value];
    if (!viewport || !activeSlide) return;

    const viewportCenter = viewport.clientWidth / 2;
    const slideCenter = activeSlide.offsetLeft + activeSlide.offsetWidth / 2;

    translatePx.value = viewportCenter - slideCenter;
}

function advanceSlide() {
    if (props.slides.length <= 1 || isResetting.value) return;

    const nextStep = stepIndex.value + 1;
    isTransitionEnabled.value = true;
    stepIndex.value = nextStep;

    nextTick(updateCenterPosition);

    if (nextStep === props.slides.length) {
        isResetting.value = true;
        resetTimeout = setTimeout(() => {
            isTransitionEnabled.value = false;
            stepIndex.value = 0;

            nextTick(() => {
                updateCenterPosition();
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        isTransitionEnabled.value = true;
                        isResetting.value = false;
                    });
                });
            });
        }, 520);
    }
}

function goToSlide(targetIndex: number) {
    if (targetIndex < 0 || targetIndex >= props.slides.length) return;
    if (resetTimeout) clearTimeout(resetTimeout);
    isResetting.value = false;
    isTransitionEnabled.value = true;
    stepIndex.value = targetIndex;
    nextTick(updateCenterPosition);
}

function startAutoplay() {
    stopAutoplay();
    if (props.slides.length > 1) {
        timer = setInterval(advanceSlide, props.interval);
    }
}

function stopAutoplay() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

onMounted(() => {
    nextTick(() => {
        isTransitionEnabled.value = false;
        updateCenterPosition();
        requestAnimationFrame(() => {
            isTransitionEnabled.value = true;
        });
    });
    window.addEventListener("resize", updateCenterPosition);
    startAutoplay();
});

watch(
    () => props.slides,
    () => {
        slideRefs.value = [];
        stepIndex.value = 0;
        nextTick(() => {
            isTransitionEnabled.value = false;
            updateCenterPosition();
            requestAnimationFrame(() => {
                isTransitionEnabled.value = true;
            });
        });
        startAutoplay();
    }
);

onUnmounted(() => {
    stopAutoplay();
    if (resetTimeout) clearTimeout(resetTimeout);
    window.removeEventListener("resize", updateCenterPosition);
});
</script>

<template>
    <div v-if="slides.length > 0" class="w-full select-none overflow-hidden py-4">
        <div ref="viewportRef" class="relative mx-auto w-full max-w-6xl overflow-hidden">
            <div class="flex items-center"
                :class="isTransitionEnabled ? 'transition-transform duration-500 ease-out' : 'transition-none'"
                :style="{ transform: `translateX(${translatePx}px)` }">
                <div v-for="(slide, idx) in extendedSlides" :key="`${slide.id}-${idx}`"
                    :ref="(el) => { slideRefs[idx] = el as HTMLElement | null }" class="w-fit shrink-0 px-2 sm:px-3">
                    <!-- Card Film: Poster di kiri, Detail dengan bg mengambang di tengah kanan -->
                    <div class="flex flex-col items-center justify-center text-white transition-all duration-500 sm:flex-row sm:items-center"
                        :class="idx === trackIndex
                            ? 'scale-100 opacity-100 shadow-2xl'
                            : 'scale-90 opacity-45'
                            ">
                        <!-- Poster Kiri -->
                        <div class="w-52 shrink-0 overflow-hidden sm:w-52">
                            <NuxtImg :src="`https://image.tmdb.org/t/p/w500${slide.poster_path}`" :alt="slide.title"
                                class="aspect-[2/3] h-full w-full object-cover" />
                        </div>

                        <!-- Informasi & Sinopsis Kanan -->
                        <div class="h-fit w-72 shrink-0 self-center bg-black p-5 sm:w-80 sm:p-6">
                            <div class="flex min-w-0 flex-col justify-center text-left">
                                <div class="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-white sm:text-base">
                                    <span class="text-[#F5C518]">★</span>
                                    <span>{{ Math.round(slide.vote_average || 0) }}</span>
                                </div>

                                <h2
                                    class="truncate text-xl font-semibold tracking-tight text-white sm:text-2xl md:text-3xl">
                                    {{ slide.title }}
                                </h2>

                                <p class="mt-1.5 text-sm text-zinc-400">
                                    {{ slide.release_date?.substring(0, 4) }} <span class="mx-1 text-zinc-600">•</span>
                                    {{ slide.original_title }}
                                </p>

                                <p
                                    class="mt-3 line-clamp-5 text-xs leading-relaxed text-zinc-200 sm:mt-4 sm:line-clamp-6 sm:text-sm">
                                    {{ slide.overview || "No overview available" }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Dots Indikator di Bawah -->
        <div class="mt-6 flex items-center justify-center gap-2">
            <button v-for="(slide, index) in slides" :key="slide.id" type="button"
                :aria-label="`Slide ${index + 1}: ${slide.title}`" @click="goToSlide(index)"
                class="h-2 rounded-full bg-[#E74C3C] transition-all duration-300"
                :class="index === activeSlideIndex ? 'w-6 opacity-100' : 'w-2 opacity-40 hover:opacity-75'" />
        </div>
    </div>
</template>