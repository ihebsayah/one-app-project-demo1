<template>
  <section>
    <div
      v-if="content && content.sections"
      class="flex py-4"
      v-for="section in content.sections"
      :key="section.id"
    >
      <TextSection
        v-if="section.type === 'text'"
        :section="section"
        :allowEditing="allowEditing"
      />
    </div>
    <button @click="addSection">Add Section</button>
  </section>
</template>

<script lang="ts" setup>
import { onMounted, ref, type Ref } from "vue";
import type { PageContent } from "../types";
import TextSection from "./TextSection.vue";
import { v4 as uuid } from "uuid";

const content: Ref<PageContent> = ref({
  sections: [],
});
const props = defineProps<{
  content: PageContent;
  allowEditing?: boolean;
}>();
onMounted(() => {
  content.value = props.content;
});

const addSection = () => {
  if (!content.value.sections) {
    content.value.sections = [];
  }
  content.value.sections.push({
    id: uuid(),
    type: "text",
    title: "New Section",
    text: "New Section",
    shouldDisplayTitle: true,
  });
};
</script>
