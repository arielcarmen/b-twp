<template>
  <main class="w-full">
    <div class="flex items-start">
      <div class="" v-for="category in storeCategory.categories" :key="category.id">
        <Category :category_props="category" :color="getColor()"/>
      </div>
      <div class="addButton !w-[380px] shrink-0 m-10 text-center py-4 px-7 rounded-xl text-xl bg-white">
        <i class="fa-solid fa-plus font-black" v-if="!isShow" @click="isShow=true"></i>
        <div class="" v-if="isShow">
          <form @submit.prevent="handleCategories()">
            <input
              type="text"
              v-model="form.name"
              class="border !text-lg w-full py-1.5 !pr-3 pl-1 text-gray-900 focus:outline-none sm:text-sm/6"
            />
          </form>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import Category from '@/components/Category.vue'
import { useCategoryStore } from '@/stores/category'
import { onMounted, watch, ref } from 'vue'
const storeCategory = useCategoryStore()

const isShow = ref(false)
const form = ref({
  name: '',
})

onMounted(() => storeCategory.getCategories())

const handleCategories = async() => {
  const dataCategory = {
    name: form.value.name,
  }
  await storeCategory.addCategories(dataCategory)

  form.value = { id: null, name: '' }
  isShow.value = false


}

const colors = ["orange","blue", "green", "purple", "teal","amber","cyan","yellow"]

const categoryColors = ref({})

const getColor = () => {

  const random = colors[Math.floor(Math.random() * colors.length)]

  const chosen = {
    border: `border-${random}-500`,
    bg: `bg-${random}-100`,
    text: `text-${random}-600`,
  }


  return chosen
}
console.log(getColor(1))
</script>
