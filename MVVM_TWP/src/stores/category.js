import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const useCategoryStore = defineStore(
  'storeCategory',
  () => {
    const categories = ref([])
    const category = ref(null)
    const error = ref(null)
    const isLoading = ref(false)
    const toast = useToast()

    const getCategories = async () => {
      try {
        isLoading.value = true
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/categories?per_page=100`)
        if (!response.ok) {
          throw new Error(`Cannot fetch categories`)
        }
        categories.value = await response.json()
      } catch (err) {
        console.log(err.message)
        toast.error('Cannot fetch categories. Check your internet connexion...')
      } finally {
        isLoading.value = false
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
          if (response.status === 400) {
            toast.error('This category already exists !')
          } else if (response.status === 500) {
            toast.error('Category name is not correct !')
          } else {
            toast.error('Cannot add category. Check your internet connexion...')
          }
        } else {
          const newCategory = await response.json()
          categories.value.push(newCategory)
          toast.success('Category added successfully')
        }
      } catch (err) {
        toast.error('Cannot add category. Check your internet connexion...')
        console.log(err.message)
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
        if (!response.ok) {
          if (response.status === 400) {
            toast.error('This category already exists !')
          } else if (response.status === 500) {
            toast.error('Category name is not correct !')
          } else {
            toast.error('Cannot add category. Check your internet connexion...')
          }
        } else {
          const updatedCategory = await response.json()
          const index = categories.value.findIndex((c) => c.id === id)
          if (index !== -1) {
            categories.value[index] = updatedCategory
          }
          toast.success('Category updated successfully')
        }
      } catch (err) {
        console.log(err.message)
        toast.error('Cannot add category. Check your internet connexion...')
      }
    }
    const deleteCategories = async (catId) => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts?categories=${catId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
          },
        })
        const allPost = await response.json()
        console.log(allPost)

        allPost.forEach(async (post) => {
          await fetch(`${import.meta.env.VITE_BASE_URL}/posts/${post.id}?force=true`, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
            },
          })
        })

        const responseCat = await fetch(
          `${import.meta.env.VITE_BASE_URL}/categories/${catId}?force=true`,
          {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
            },
          },
        )
        if (responseCat.status == '403') {
          toast.error('Could not delete this category')
          throw new Error('  Could not delete ressource  ')
        } else if (responseCat.status == '200') {
          toast.success('Category deleted successfully')
        }
        categories.value = categories.value.filter((c) => c.id !== catId)
      } catch (err) {
        console.log(err.message)
        toast.error('Cannot delete category. Check your internet connexion...')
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
