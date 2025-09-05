<template>
  <div class="max-w-3xl mx-auto p-2">
    <form class="space-y-6">
      <!-- Title Field -->
      <div class="col-span-full">
        <label
          for="street-address"
          class="block text-sm/6 font-medium text-gray-900"
          >Title</label
        >
        <div class="mt-2">
          <input
            type="text"
            name="street-address"
            id="street-address"
            autocomplete="street-address"
            class="block w-full rounded-md bg-white px-1 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/8 border border-black"
          />
        </div>
      </div>

      <!-- Employment Type Field -->
      <div class="sm:col-span-3">
        <label for="country" class="block text-sm/6 font-medium text-gray-900"
          >Employment type</label
        >
        <div class="mt-2 grid grid-cols-1">
          <select
            id="country"
            name="country"
            class="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 border border-black"
          >
            <option value="">Please select</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="freelance">Freelance</option>
            <option value="internship">Internship</option>
          </select>
          <svg
            class="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            data-slot="icon"
          >
            <path
              fill-rule="evenodd"
              d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
      </div>
      <!-- Employment Type Field -->

      <!-- Currently Working Checkbox -->
      <div class="flex items-center gap-3">
        <div
          class="flex items-center justify-center w-10 h-10 bg-green-600 rounded-md"
        >
          <input type="checkbox" v-model="isChecked" />
        </div>
        <span class="text-gray-700 text-lg"
          >I am currently working in this role</span
        >
      </div>

      <!-- Start Date Field -->
      <!-- Start Date Field -->
      <div class="space-y-2">
        <label for="startDate" class="block text-gray-600 text-lg">
          Start date<span class="text-red-500">*</span>
        </label>
        <div class="grid grid-cols-2 gap-4">
          <!-- Month Select -->
          <div class="relative">
            <select
              id="startMonth"
              class="w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 border border-black focus:outline-indigo-600"
            >
              <option value="">Month</option>
              <option value="1">January</option>
              <option value="2">February</option>
              <option value="3">March</option>
              <option value="4">April</option>
              <option value="5">May</option>
              <option value="6">June</option>
              <option value="7">July</option>
              <option value="8">August</option>
              <option value="9">September</option>
              <option value="10">October</option>
              <option value="11">November</option>
              <option value="12">December</option>
            </select>
            <svg
              class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-5 text-gray-500"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </div>

          <!-- Year Select -->
          <div class="relative">
            <select
              id="startYear"
              class="w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 border border-black focus:outline-indigo-600"
            >
              <option value="">Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <!-- More years -->
            </select>
            <svg
              class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-5 text-gray-500"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      <!-- End Date Field -->
      <!-- Start Date Field -->
      <div class="space-y-2">
        <label for="startDate" class="block text-gray-600 text-lg">
          Start date<span class="text-red-500">*</span>
        </label>
        <div class="grid grid-cols-2 gap-4">
          <!-- Month Select -->
          <div class="relative">
            <select
              id="startMonth"
              class="w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 border border-black focus:outline-indigo-600"
            >
              <option value="">Month</option>
              <option value="1">January</option>
              <option value="2">February</option>
              <option value="3">March</option>
              <option value="4">April</option>
              <option value="5">May</option>
              <option value="6">June</option>
              <option value="7">July</option>
              <option value="8">August</option>
              <option value="9">September</option>
              <option value="10">October</option>
              <option value="11">November</option>
              <option value="12">December</option>
            </select>
            <svg
              class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-5 text-gray-500"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </div>

          <!-- Year Select -->
          <div class="relative">
            <select
              id="startYear"
              class="w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 border border-black focus:outline-indigo-600"
            >
              <option value="">Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <!-- More years -->
            </select>
            <svg
              class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-5 text-gray-500"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      <!-- Location Field -->
      <div class="space-y-2">
        <label for="location" class="block text-gray-600 text-lg">
          Location
        </label>
        <input
          type="text"
          id="location"
          placeholder=" Ex: New York, NY"
          class="block w-full rounded-md bg-white px-1 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/8 border border-black"
        />
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
const isChecked = ref(false);
const selectedOption = ref("");

// Optional: reset select when unchecked
</script>

<style scoped>
select:disabled {
  background-color: #f0f0f0;
  color: #888;
}
</style>
