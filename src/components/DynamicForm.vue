<template>
  <div>
    <form class="space-y-4">
      <label>
        Choose an option:
        <select
          v-model="selectedOption"
          class="border p-2 rounded border-black py-1"
        >
          <option disabled value="">-- Please select --</option>
          <option value="ExpSection">Experience Section</option>
          <option value="CertSection">Certification section</option>
          <option value="SkillSection">Skill section</option>
          <option value="ProjectSection">Project section</option>
        </select>
      </label>

      <ExperienceForm v-show="selectedOption === 'ExpSection'" />

      <div v-show="selectedOption === 'CertSection'">
        <label>
          Enter Email:
          <input type="email" class="border p-2 rounded" />
        </label>
      </div>

      <div v-show="selectedOption === 'SkillSection'">
        <label>
          Enter Number:
          <input type="number" class="border p-2 rounded" />
        </label>
      </div>
      <div v-show="selectedOption === 'ProjectSection'">
        <label>
          Enter Number:
          <input type="number" class="border p-2 rounded" />
        </label>
      </div>
    </form>
  </div>
</template>

<script setup>

import { ref } from "vue";
import ExperienceForm from "./ExperienceForm.vue";

const selectedOption = ref("");
console.log(selectedOption.value);
</script>

<style scoped>
label {
  color: #000;
}
</style>
