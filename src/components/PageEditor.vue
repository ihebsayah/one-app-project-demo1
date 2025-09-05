<template>
  <section>
    <div
      v-if="content && content.sections"
      class="flex py-4"
      v-for="section in content.sections"
      :key="section.id"
    >
      <TextSection
        v-if="section.type === 'TextSection'"
        :section="section"
        :allowEditing="allowEditing"
      />
      <ModalWrapper v-model="show" />

      <!-- <TextSection
        v-if="section.type === 'TextSection'"
        :section="section"
        :allowEditing="allowEditing"
      /> -->
    </div>
    <button @click="addSection">Add Section</button>
    <!-- <h2>Experience</h2>
    <div
      v-if="content && content.sections"
      class="flex py-4"
      v-for="section in content.sections"
      :key="section.id"
    >
      <ExpSection
        v-if="section.type === 'ExpSection'"
        :section="section"
        :allowEditing="allowEditing"
      />
    </div>
    <button @click="AddExpSection">Add Experience</button> -->
    <!--<h2>Certifications</h2>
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
    <button @click="addSection">Add Certifications</button>
    <h2>Skills</h2>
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
    <button @click="addSection">Add skills</button>
    <h2>My Projects</h2>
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
    <button @click="addSection">Add Projects</button> -->
  </section>
</template>

<script lang="ts" setup>
import ModalWrapper from "./ModalWrapper.vue";

import { onMounted, ref, type Ref } from "vue";
import type { PageContent } from "../types";
import TextSection from "./TextSection.vue";
import { v4 as uuid } from "uuid";
import ExpSection from "./ExpSection.vue";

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
const show = ref(false);

const addSection = () => {
  show.value = true;
  if (!content.value.sections) {
    content.value.sections = [];
  }

  content.value.sections.push({
    id: uuid(),
    type: "TextSection",
    title: "New Section",
    text: "Type your text here",
    shouldDisplayTitle: true,
  });
};

const AddExpSection = () => {
  if (!content.value.sections) {
    content.value.sections = [];
  }
  content.value.sections.push({
    id: uuid(),
    type: "ExpSection",
    title: "Job Title",
    text: "Position",
    Date: "Date",
    shouldDisplayTitle: true,
  });
};
</script>

<style lang="css" scoped>
* {
  background-color: #f4f2ee;
}
h2 {
  color: #000;
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 1rem;
  margin-bottom: 1rem;
}
button {
  background-color: #000;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  margin-bottom: 1rem;
}
</style>
