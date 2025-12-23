<script setup>
import { ref } from "vue";
import MaterialModal from "./modal/MaterialModal.vue";
const isModalOpened = ref(false);
const insertedMaterial = ref(null);

function openModal() {
    isModalOpened.value = !isModalOpened.value;
}

function closeModal() {
    isModalOpened.value = false;
}

function handleInsertMaterial(material) {
    insertedMaterial.value = material;
}
</script>

<template>
    <main class="py-18 px-21">
        <div
            v-if="insertedMaterial"
            class="w-60 relative aspect-square rounded-lg"
        >
            <img :src="insertedMaterial?.thumbnail" />
            <button
                @click="insertedMaterial = null"
                class="w-10 h-10 cursor-pointer absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 flex items-center justify-center rounded-full bg-white border border-black/10"
            >
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M14.3333 14.3333L1 1M14.3333 1L1 14.3333"
                        stroke="black"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                </svg>
            </button>
        </div>

        <button
            v-else
            @click="openModal"
            class="w-60 text-base/none font-medium cursor-pointer aspect-square flex flex-col gap-2.5 items-center justify-center border border-[#C7C7C7] hover:border-black rounded-lg"
        >
            <svg
                width="50"
                height="50"
                viewBox="0 0 50 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M23.9771 6.22919C14.6375 6.22919 9.96663 6.22919 7.06663 9.12919C4.16663 12.0292 4.16455 16.6979 4.16455 26.0334C4.16455 35.3688 4.16455 40.0375 7.06663 42.9375C9.96663 45.8375 14.6375 45.8375 23.975 45.8375C33.3146 45.8375 37.9854 45.8375 40.8854 42.9375C43.7854 40.0375 43.7875 35.3688 43.7875 26.0334V24.9917"
                    stroke="#888888"
                    stroke-width="2"
                    stroke-linecap="round"
                />
                <path
                    d="M10.4146 43.7292C19.1854 33.8313 29.0416 20.7021 43.7479 30.5479"
                    stroke="#888888"
                    stroke-width="2"
                />
                <path
                    d="M37.4916 4.16251V20.8458M45.8333 12.4521L29.1458 12.4833"
                    stroke="#888888"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            Add Material
        </button>

        <MaterialModal
            @insertMaterial="handleInsertMaterial"
            @closeModal="closeModal"
            :isModalOpened
        />
    </main>
</template>
