<script setup>
const { activeCategory } = defineProps({
    activeCategory: String,
});
import { CATEGORIES } from "../../utils/materialData";
</script>

<template>
    <nav class="flex items-center gap-2.5">
        <button
            v-for="category in CATEGORIES"
            @click="$emit('changeCategory', category.id)"
            :class="{ active: category.id === activeCategory }"
        >
            {{ category.label }}
        </button>
    </nav>
</template>

<style scoped>
nav button {
    font-size: 1rem;
    line-height: 1.4;
    color: #6e6e6e;
    font-weight: 500;
    padding: 8px 18px;
    border: 1px solid #ebebeb;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.1s ease-in;
}

nav button:hover {
    color: black;
    border: 1px solid black;
}

button.active,
button.active:hover {
    border: 1px solid #0068e1;
    color: #0068e1;
    background-color: #eaf3ff;
}
</style>
