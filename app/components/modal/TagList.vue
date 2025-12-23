<script setup lang="ts">
const { activeCategory, activeTags } = defineProps<{
    activeCategory: String;
    activeTags: string[];
}>();
import { getTagsByCategory } from "../../utils/materialData";
import { computed } from "vue";

const tags = computed(() => getTagsByCategory(activeCategory));
</script>

<template>
    <div class="flex items-center gap-2.5">
        <button
            v-for="tag in tags"
            @click="$emit('toggleTag', tag)"
            :class="{ active: activeTags.includes(tag) }"
        >
            {{ tag }}
        </button>
    </div>
</template>

<style scoped>
div button {
    font-size: 13px;
    line-height: 1.4;
    color: #6e6e6e;
    font-weight: 500;
    padding: 6px 14px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.1s ease-in;
}

div button:hover {
    color: black;
}

button.active,
button.active:hover {
    color: #0068e1;
    background-color: #eaf3ff;
}
</style>
