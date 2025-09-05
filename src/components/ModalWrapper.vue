<template>
  <div>
    <Modal v-model="modelValue"> </Modal>
  </div>
</template>

<script setup>
import Modal from "./Modal.vue";
const modelValue = defineModel();
</script>

<style scoped></style>
