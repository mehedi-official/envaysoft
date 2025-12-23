<script setup lang="ts">
    const { material, is_selected } = defineProps<{ 
        is_selected: boolean,
        material: {
            id: number,
            name: string,
            category: string,
            tags: string[],
            thumbnail: string
        }}>();
</script>

<template>
    <article @click="$emit('select', material)" :class="{ 'active-border': is_selected }" class="cursor-pointer w-auto aspect-square border border-[#EBEBEB] hover:border-black rounded-lg p-1.5">
        <div class="bg-[#E7DECD] relative w-full h-full rounded-sm">
            <img :src="material.thumbnail" alt="">
            <p :class="{ 'active-bg': is_selected }" class="absolute bottom-0 left-0 p-2 rounded-sm bg-black text-white text-xs/none">{{ material.name }}</p>
            <span v-if="is_selected" class="checkbox w-5 aspect-square flex items-center justify-center bg-[#0068E1] rounded-full absolute right-1.5 top-1.5">
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.600006 4.09998L3.10001 6.59998L8.60001 0.599976" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </span>
        </div>
    </article>
</template>

<style scoped>
    .active-border, .active-border:hover {
        border: 1px solid #0068E1;
    }

    .active-bg, .active-bg:hover {
        background-color: #0068E1;
    }
</style>