import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const useCategoryStore = defineStore(
  'storeCategory',
  () => {
    const categories = ref([])
    const category = ref(null)
    const error = ref(null)
    const toast = useToast()

    const getCategories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/categories?per_page=100`)
        if (!response.ok) {
          throw new Error(`HTTP error! status ${response.status}`)
        }
        categories.value = await response.json()
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Unknown error occurred'
      }
    }

    const addCategories = async (data) => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/categories`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
          },
          body: JSON.stringify(data),
        })
        if (!response.ok) {
          throw new Error(`HTTP error! status ${response.status}`)
        }
        categories.value.push(data)
        getCategories()
        toast.success('add successfully')
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Unknown error occurred'
        toast.error('error !')
      }
    }
    const updateCategories = async (id, data_name) => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/categories/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
          },
          body: JSON.stringify(data_name),
        })
        getCategories()
        toast.success('update successfully')
        // categories.value = await response.json()
        // const index = categories.value.findIndex((n) => n.id === id)
        // if (index !== -1) {
        //   categories.value[index] = data.data_name
        // }
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Unknown error occurred'
        toast.error('error !')
      }
    }
    const deleteCategories = async (id) => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}/categories/${id}?force=true`,
          {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
            },
          },
        )

        getCategories()
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Unknown error occurred'
        toast.error('error !')
      }
    }

    return {
      category,
      categories,
      getCategories,
      addCategories,
      updateCategories,
      deleteCategories,
    }
  },
  {
    persist: true,
  },
)
