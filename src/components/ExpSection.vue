<template lang="">
  <section :class="className" v-if="section" @click="edit">
    <div class="flex-1" v-if="!isEditing">
      <h3 class="text-lg font-bold" v-if="section.shouldDisplayTitle">
        {{ section.title }}
      </h3>
      <p class="text-red-400">{{ section.text }}</p>
    </div>

    <div class="flex-1" v-else>
      <input
        class="border rounded border-red-800 bg-yellow-700 text-lg font-bold w-full p-1"
        v-model="section.title"
      />
      <textarea
        class="border rounded border-red-800 bg-gray-950 w-full p-1"
        v-model="section.text"
      />
      <button v-if="isEditing" @click.stop="save">Save</button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { ExpSection } from "../types";
import { computed, onMounted, ref, type Ref } from "vue";

const section: Ref<ExpSection | null> = ref(null);
const isEditing = ref(false);

const props = defineProps<{
  section: ExpSection;
  allowEditing?: boolean;
}>();

onMounted(() => {
  section.value = props.section;
});

const className = computed(() => {
  return {
    // "hover:bg-gray-900": !isEditing.value && props.allowEditing,
    "cursor-pointer": !isEditing.value && props.allowEditing,
    "flex ": true,
    "py-4": true,
    "w-full": true,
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
</script>
<style lang=""></style>
