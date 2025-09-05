<template>
  <!-- <section :class="className" v-if="section" @click="edit">
    <div class="flex-1" v-if="!isEditing">
      <h3 class="text-lg font-bold" v-if="section.shouldDisplayTitle">
        {{ section.title }}
      </h3>
      <p class="text-gray-400">{{ section.text }}</p>
    </div>

    <div class="flex-1" v-else> -->
  <!-- <input
        class="border rounded border-gray-800 bg-white-950 text-lg font-bold w-full p-1"
        v-model="section.title"
      />
      <textarea
        class="border rounded border-gray-800 bg-gray-950 w-full p-1"
        v-model="section.text"
      /> -->
  <!-- </div>
  </section> -->
  <Modal />
  <button v-if="isEditing" @click.stop="save">Save</button>
</template>
<script lang="ts" setup>
import Modal from "./Modal.vue";
import { computed, onMounted, ref, type Ref } from "vue";
import type { TextSection } from "../types";

const section: Ref<TextSection | null> = ref(null);
const isEditing = ref(false);
const modelValue = defineModel();
const props = defineProps<{
  section: TextSection;
  allowEditing?: boolean;
  isOpen: Boolean;
}>();

onMounted(() => {
  section.value = props.section;
});

const className = computed(() => {
  return {
    "hover:bg-gray-900": !isEditing.value && props.allowEditing,
    "cursor-pointer": !isEditing.value && props.allowEditing,
    "flex ": true,
    "py-4": true,
    "w-full": true,
    "baclkground-white": true,
  };
});

const edit = () => {
  if (props.allowEditing && !isEditing.value) {
    isEditing.value = true;
  }
};

const save = () => {
  if (props.allowEditing) {
    isEditing.value = false;
  }
};
//modal
</script>
<style scoped>
.hover\:bg-gray-900:hover {
  background-color: #1f2937;
}
</style>
