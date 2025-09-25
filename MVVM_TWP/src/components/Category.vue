<template>
  <div class="">
    <div class="p-10 w-[450px] space-y-5">
      <div class="title flex justify-between items-center bg-white rounded-xl py-4 px-7 font-bold">
        <div class="flex space-x-3 text-2xl" v-show="!isShow" >
          <h2 class="first-letter:uppercase">{{ props.category_props.name }}</h2>
          <span :class="['rounded-full px-3 text-center text-xl', props.color?.bg,props.color?.text]">{{ count }}</span>
        </div>
        <div class="" v-if="isShow">
          <form @submit.prevent="updateCategory(id)">
            <input type="text" v-model="form.name" class="border !text-lg w-5/6 py-1.5 !pr-3 pl-1 text-gray-900 focus:outline-none sm:text-sm/6"/>
          </form>
        </div>
        <div class="flex space-x-3">
          <i class="fa-regular fa-pen-to-square" @click="isShow = true"></i>
          <i class="fa-solid fa-delete-left" @click="storeCategory.deleteCategories(id)"></i>
        </div>
      </div>

      <div class="h-[1px] bg-black/10"></div>
      <div class="card space-y-5">
        <div class="addButton w-full text-center p-3 rounded-xl text-xl bg-white">
          <i class="fa-solid fa-plus font-black"></i>
        </div>
        <div :class="['group postit w-full border-t-5 p-5 space-y-5 rounded-xl bg-white', props.color?.border]">
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <h3 class="font-bold text-2xl">Lorem ipsum dolor</h3>
              <button class="hidden group-hover:block bg-red-100 text-red-600 px-2 rounded-full"><i class="fa-solid fa-trash"></i>delete</button>
            </div>
            <p class="text-lg text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa hic saepe veniam
              possimus? Odio ullam quo suscipit quod. Ipsa, iusto possimus eos officiis similique
              nemo soluta repudiandae delectus accusantium doloribus!
            </p>
          </div>
          <div class="flex justify-between items-center text-lg">
            <h3 :class="['rounded-full p-2 w-10 text-center',props.color?.bg]">A</h3>
            <span class="number-comment"><i class="fa-regular fa-comment"></i>20</span>
          </div>
        </div>
        <div :class="['postit w-full border-t-5 p-5 space-y-5 rounded-xl bg-white', props.color?.border]">
          <div class="space-y-3">
            <h3 class="font-bold text-2xl">Lorem ipsum dolor</h3>
            <p class="text-lg text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa hic saepe veniam
              possimus? Odio ullam quo suscipit quod. Ipsa, iusto possimus eos officiis similique
              nemo soluta repudiandae delectus accusantium doloribus!
            </p>
          </div>
          <div class="flex justify-between items-center text-lg">
            <h3 :class="['rounded-full p-2 w-10 text-center',props.color?.bg]">A</h3>
            <span class="number-comment"><i class="fa-regular fa-comment"></i>20</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useCategoryStore } from '@/stores/category'
import { ref } from 'vue'

const props = defineProps({
  category_props: Object,
  color: Object
})
const isShow = ref(false)

const id = props.category_props.id
const count = props.category_props.count

import { computed } from 'vue'

const border = computed(() => props.color.border || 'border-red-200')
const storeCategory = useCategoryStore()

const form = ref({
  name:props.category_props.name
})

const updateCategory = (id) => {
  const dataCategory = {
    name: form.value.name,
  }
 storeCategory.updateCategories(id, dataCategory)
   form.value = { id: null, name: '' }
   isShow.value = false
}

console.log(props.color.bg)
</script>
