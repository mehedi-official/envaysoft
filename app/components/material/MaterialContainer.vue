<script setup lang="ts">
import { computed } from "vue";
import { filterMaterial } from "../../utils/materialData";
const { activeCategory, activeTags, selectedMaterial } = defineProps<{
    activeCategory: String;
    activeTags: string[];
    selectedMaterial: {
        id: number;
        name: string;
        category: string;
        tags: string[];
        thumbnail: string;
    }[];
}>();

const materials = computed(() => filterMaterial(activeCategory, activeTags));

const test = (selectedMaterial, material) => {
    const idx = selectedMaterial.findIndex((m) => m.id === material.id);
    return idx === -1 ? false : true;
};
</script>

<template>
    <section
        class="mt-6 pb-10 overflow-y-scroll max-h-80 grid grid-cols-7 gap-3"
    >
        <Material
            v-for="material in materials"
            :key="material.id"
            :is_selected="test(selectedMaterial, material)"
            :material
            @select="(m) => $emit('select', m)"
        />
    </section>
</template>
