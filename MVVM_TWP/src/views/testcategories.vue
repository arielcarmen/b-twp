<template>
  <div>
    <button class="bg-blue-800 my-5 text-white" @click="isShow = true">+Add</button>
    <form @submit.prevent="handleCategories">
      <div class="space-x-5" v-if="isShow">
        <input class="border-2 p-1" type="text" v-model="form.name" placeholder="name" />
        <button class="bg-black text-white p-1 ml-3">submit</button>
      </div>
    </form>
    <table class="w-[700px] mt-5">
      <thead class="text-white bg-black">
        <tr>
          <th>Name</th>
          <th></th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="category in storeCategory.categories"
          :key="category.id"
          class="!text-black !text-xl p-2"
        >
          <td>{{ category.name }}</td>
          <td class="text-blue-500" @click="editCategory(category)"><button>update</button></td>
          <td class="text-red-500" @click="storeCategory.deleteCategories(category.id)">
            <button>delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import { useCategoryStore } from '@/stores/category'
import { onMounted, watch, ref } from 'vue'
const storeCategory = useCategoryStore()

const isShow = ref(false)
const form = ref({
  name: '',
})
const editCategory = (category) => {
  isShow.value = true
  form.value = {
    id: category.id,
    name: category.name,
  }
}
onMounted(() => storeCategory.getCategories())
watch(
  storeCategory.categories,
  (newValue) => {
    storeCategory.getCategories = newValue
  },
  { deep: true },
)

const handleCategories = () => {
  if (!form.value.id) {
    const dataCategory = {
      name: form.value.name,
    }
    storeCategory.addCategories(dataCategory)
  } else {
    updateCategory(form.value.id)
  }
  form.value = { id: null, name: '' }
}
const updateCategory = (id) => {
  const dataCategory = {
    name: form.value.name,
  }
  storeCategory.updateCategories(id, dataCategory)
}
</script>
