<script setup lang="ts">
interface Props {
    framework?: string
    year?: number | string
}

withDefaults(defineProps<Props>(), {
    framework: 'Nuxt 4',
    year: 2026,
})
</script>

<template>
    <footer class="w-full bg-[#13191e] px-6 py-8 text-xs text-[#6b7280] sm:px-10">
        <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
            <!-- Kiri: Copyright -->
            <p class="text-center sm:text-left">
                &copy; {{ year }} MoovieTime. All rights reserved.
            </p>

            <!-- Tengah: Logo Clapperboard + MoovieTime -->
            <NuxtLink to="/" aria-label="MoovieTime Home"
                class="flex items-center gap-1.5 text-[#5e646b] transition-colors hover:text-[#9ca3af]">
                <svg viewBox="0 0 28 28" class="h-6 w-6 shrink-0 fill-current" aria-hidden="true">
                    <path
                        d="M4 6.5 21.5 3l.8 4-17.5 3.5-.8-4ZM5 11.5h18v12.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 5 24V11.5Zm6.5 3.2v7.8l6.5-3.9-6.5-3.9Z" />
                </svg>
                <span class="text-[11px] leading-[1.05] font-bold tracking-tight">
                    Moovie<br />Time
                </span>
            </NuxtLink>

            <!-- Kanan: Made with -->
            <p class="text-center sm:text-right">
                Made with &lt;{{ framework }}&gt;
            </p>
        </div>
    </footer>
</template>