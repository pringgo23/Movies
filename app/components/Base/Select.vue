<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

export interface SelectOption {
  label: string;
  value: string | number;
}

const props = withDefaults(
  defineProps<{
    modelValue: string | number;
    options: SelectOption[];
    placeholder?: string;
  }>(),
  {
    placeholder: "Popularity",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string | number];
}>();

const isOpen = ref(false);
const containerRef = ref<HTMLElement | null>(null);

const selectedLabel = computed(() => {
  const found = props.options.find((opt) => opt.value === props.modelValue);
  return found ? found.label : props.placeholder;
});

function toggleDropdown() {
  isOpen.value = !isOpen.value;
}

function selectOption(option: SelectOption) {
  emit("update:modelValue", option.value);
  isOpen.value = false;
}

function handleClickOutside(event: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div ref="containerRef" class="relative w-full select-none">
    <!-- Tombol Trigger Select -->
    <button
      type="button"
      @click="toggleDropdown"
      class="flex w-full items-center justify-between rounded border border-white/10 bg-[#2C3440] px-3.5 py-2.5 text-left text-zinc-200 transition-colors hover:border-white/20 focus:outline-none"
    >
      <span class="truncate">{{ selectedLabel }}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        class="ml-2 h-4 w-4 shrink-0 text-zinc-300 transition-transform duration-200"
        :class="isOpen ? 'rotate-0' : 'rotate-180'"
      >
        <path
          fill-rule="evenodd"
          d="M9.47 6.47a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 1 1-1.06 1.06L10 8.06l-3.72 3.72a.75.75 0 0 1-1.06-1.06l4.25-4.25Z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <!-- Daftar Menu Dropdown dengan Linear Gradient #0E1723 (100%) -> #1E232A (0%) -->
    <div
      v-if="isOpen"
      class="absolute left-0 right-0 z-30 mt-1 overflow-hidden rounded-b border border-white/10 shadow-2xl bg-[#2C3440]" 
    >
      <ul class="py-1.5">
        <li v-for="option in options" :key="option.value">
          <button
            type="button"
            @click="selectOption(option)"
            class="flex w-full items-center justify-between px-3.5 py-2 text-left hover:bg-white/10"
            :class="
              option.value === modelValue
                ? 'font-medium text-white'
                : 'text-zinc-300'
            "
          >
            <span>{{ option.label }}</span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>