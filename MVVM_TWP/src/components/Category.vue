<template>
  <div class="bg-[#F1F2F4] rounded-2xl text-[#292a2e]">
    <div class="p-2 w-[370px] space-y-3">
      <div class="title flex justify-between items-center rounded-xl p-4 py-2 font-bold">
        <div class="w-full flex justify-between items-center text-2xl" v-show="!isShow">
          <h2 class="text-lg first-letter:uppercase">{{ props.category_props.name }}</h2>
          <!-- <span
            :class="['rounded-full px-3 text-center text-xl', props.color?.bg, props.color?.text]"
            >{{ count }}</span
          > -->
          <div class="flex space-x-3 text-lg ">
            <i class="fa-regular fa-pen-to-square" @click="isShow = true"></i>
            <i class="fa-solid fa-delete-left hover:text-red-500" @click="deleteCategory(id)"></i>
          </div>
        </div>

        <div class="" v-if="isShow">
          <form @submit.prevent="updateCategory(id)">
            <input
              type="text"
              v-model="form.name"
              class="border border-cyan-600 rounded-lg outline-none !text-lg w-full py-1.5 px-3 text-gray-900 focus:outline-none sm:text-sm/6"
            />
          </form>
        </div>
      </div>

      <div class="h-[1px] bg-black/10"></div>
      <div
        :class="[
          'before-post bg-[#1B9394] h-20 rounded-xl flex items-center justify-center text-3xl font-bold text-white space-x-3',
          props.color?.bg,
        ]"
      >
        <h2 class="first-letter:uppercase">{{ props.category_props.name }}</h2>
        <span class="rounded-full bg-white/20 px-2 text-lg">{{ count }}</span>
      </div>
      <div class="card space-y-3">
        <div
          class="group postit border-2 border-gray-300 w-full p-5 space-y-1 rounded-xl bg-white shadow-sm"
        >
          <div class="space-y-1">
            <div class="flex justify-between items-center">
              <h3 class="font-medium text-lg">Lorem ipsum dolor</h3>
              <button class="hidden group-hover:block bg-red-100 text-red-600 px-2 rounded-full">
                <i class="fa-solid fa-trash"></i>delete
              </button>
            </div>
            <p class="text-lg text-gray-500">Lorem ipsum dolor sit amet</p>
          </div>
          <div class="flex justify-between items-center text-lg">
            <h3 :class="['rounded-full w-7 text-center text-white', props.color?.bg]">A</h3>
            <span class="number-comment"><i class="fa-regular fa-comment"></i>20</span>
          </div>
        </div>
        <div
          class="group postit border-2 border-gray-300 w-full p-5 space-y-1 rounded-xl bg-white shadow-sm"
        >
          <div class="space-y-1">
            <div class="flex justify-between items-center">
              <h3 class="font-medium text-lg">Lorem ipsum dolor</h3>
              <button class="hidden group-hover:block bg-red-100 text-red-600 px-2 rounded-full">
                <i class="fa-solid fa-trash"></i>delete
              </button>
            </div>
            <p class="text-lg text-gray-500">Lorem ipsum dolor sit amet</p>
          </div>
          <div class="flex justify-between items-center text-lg">
            <h3 :class="['rounded-full w-7 text-center text-white', props.color?.bg]">A</h3>
            <span class="number-comment"><i class="fa-regular fa-comment"></i>20</span>
          </div>
        </div>
        <button class="addButton w-full text-center p-3 rounded-xl text-lg space-x-3">
          <i class="fa-solid fa-plus font-black"></i><span>Add new post</span>
        </button>
      </div>
    </div>
  </div>
</template>
<style>
.before-post:first-of-type {
  background-color: #fc590e !important;
}
.before-post:nth-of-type(2n) {
  background-color: #1b9394;
}
.before-post:last-of-type {
  background-color: #fc590e !important;
}
</style>
<script setup>
import { useCategoryStore } from '@/stores/category'
import { ref } from 'vue'
import Swal from 'sweetalert2'
import draggable from 'vuedraggable';
const props = defineProps({
  category_props: Object,
  color: Object,
})
const isShow = ref(false)

const id = props.category_props.id
const count = props.category_props.count

import { computed } from 'vue'

const border = computed(() => props.color.border || 'border-red-200')
const storeCategory = useCategoryStore()

const form = ref({
  name: props.category_props.name,
})

const updateCategory = (id) => {
  const dataCategory = {
    name: form.value.name,
  }
  storeCategory.updateCategories(id, dataCategory)
  form.value = { id: null, name: '' }
  isShow.value = false
}

const deleteCategory = async (id) => {
  Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, delete it!',
  }).then((result) => {
    if (result.isConfirmed) {
      storeCategory.deleteCategories(id)
      Swal.fire({
        title: 'Deleted!',
        text: 'Your category has been deleted.',
        icon: 'success',
      })
    }
  })
}
</script>
