<script setup>
import { onMounted, onUnmounted } from "vue";
import CategoryList from "./CategoryList.vue";
import SearchBar from "./SearchBar.vue";
import TagList from "./TagList.vue";
import MaterialContainer from "../material/MaterialContainer.vue";

const { isModalOpened } = defineProps({
    isModalOpened: Boolean,
});
const emit = defineEmits(["closeModal", "insertMaterial"]);

const activeCategory = ref("all");
const activeTags = ref(["All"]);
const selectedMaterial = ref([]);

const handleSelect = (material) => {
    if (selectedMaterial.value.length === 0) {
        selectedMaterial.value.push(material);
        console.log(selectedMaterial.value);
    } else {
        const idx = selectedMaterial.value.findIndex(
            (m) => m.id === material.id,
        );
        if (idx === -1) return;
        else {
            selectedMaterial.value.splice(idx, 1);
        }
        console.log(selectedMaterial.value);
    }
};

const handleInsert = () => {
    emit("insertMaterial", selectedMaterial.value?.[0]);

    activeCategory.value = "all";
    activeTags.value = ["All"];
    selectedMaterial.value = [];

    emit("closeModal");
};

const handleEsc = (e) => {
    if (e.key === "Escape" && isModalOpened) {
        emit("closeModal");
    }
};

const handleToggleTag = (tag) => {
    if (tag === "All") {
        activeTags.value = ["All"];
        return;
    }

    const allIndex = activeTags.value.indexOf("All");
    if (allIndex !== -1) {
        activeTags.value.splice(allIndex, 1);
    }

    const index = activeTags.value.indexOf(tag);
    if (index > -1) {
        activeTags.value.splice(index, 1);
    } else {
        activeTags.value.push(tag);
    }

    if (activeTags.value.length === 0) {
        activeTags.value = ["All"];
    }
};

onMounted(() => window.addEventListener("keydown", handleEsc));
onUnmounted(() => window.removeEventListener("keydown", handleEsc));
</script>

<template>
    <section
        v-if="isModalOpened"
        class="overlay bg-[#55616C] fixed inset-0 z-50 flex items-center justify-center py-10"
    >
        <section class="bg-white relative min-w-7xl p-6 rounded-xl h-full">
            <header class="mb-6 flex items-center justify-between">
                <h2 class="text-2xl/tight font-medium">Select Your Material</h2>
                <button
                    @click="$emit('closeModal')"
                    class="close-btn w-7 aspect-square cursor-pointer flex items-center justify-center rounded-full bg-[#F4F7FE]"
                >
                    <svg
                        width="9"
                        height="9"
                        viewBox="0 0 9 9"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M8.09998 0.600006L0.599976 8.10002M0.599976 0.600006L8.09998 8.10002"
                            stroke="#191919"
                            stroke-opacity="0.8"
                            stroke-width="1.2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </button>
            </header>

            <main>
                <section class="flex items-center justify-between gap-12 mb-4">
                    <CategoryList
                        :activeCategory
                        @changeCategory="
                            (targetCategory) => {
                                activeCategory = targetCategory;
                                activeTags = ['All'];
                            }
                        "
                    />
                    <SearchBar />
                </section>
                <TagList
                    :activeCategory
                    :activeTags
                    @toggleTag="handleToggleTag"
                />

                <MaterialContainer
                    :activeCategory
                    :activeTags
                    :selectedMaterial
                    @select="(material) => handleSelect(material)"
                />
            </main>

            <section
                class="absolute left-0 bottom-0 flex justify-end w-full bg-white p-6"
            >
                <button
                    @click="handleInsert"
                    :disabled="selectedMaterial.length === 0"
                    class="text-base/none disabled:cursor-not-allowed cursor-pointer py-2 px-4.5 font-medium rounded-lg text-gray-400 bg-gray-200"
                    :class="{ insert: selectedMaterial.length !== 0 }"
                >
                    Insert
                </button>
            </section>
        </section>
    </section>
</template>

<style scoped>
.insert {
    color: white;
    background-color: #0068e1;
}
</style>
