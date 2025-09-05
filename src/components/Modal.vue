<template>
  <div class="modal-overlay" v-if="modelValue" @click.self="clickSelf">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="edit-title">Add Section</h2>
        <button @click="close" class="close-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <DynamicForm />
      </div>
      <div class="modal-footer">
        <div class="flex items-center justify-end gap-x-5">
          <button
            class="submit-btn rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import DynamicForm from "./DynamicForm.vue";
const modelValue = defineModel();
// const props = defineProps({
//   isOpen: Boolean,
// });
// const emit = defineEmits(["close"]);

// const close = () => emit("close");
const close = () => {
  console.log(modelValue.value);
  modelValue.value = false;
  console.log(modelValue.value);
};

const clickSelf = () => {
  modelValue.value = false;
  console.log(modelValue.value);
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background: white;
  border-radius: 10px;
  overflow: visible;
  display: flex;
  flex-direction: column;
  width: 744px;
  max-width: 100%;
  max-height: calc(100vh - 96px);
  position: relative;
  margin: 0;
}

.close-btn {
  position: absolute;
  z-index: 1;
  top: 1.5rem;
  right: 1.2rem;
}
.modal-header {
  border-bottom: 1px solid #c1bebe;
  text-align: left;
  padding: 0.8rem 4.8rem 0.8rem 2.4rem;
  display: block;
  overflow-wrap: break-word;
}

.modal-body {
  display: block;
  overflow: auto;
  padding: 2rem;
}

.modal-footer {
  display: block;
  padding: 1.1rem 2.5rem 1.1rem 2.4rem;
  border-top: 1px solid #000;
}

.edit-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #000;
}
</style>
