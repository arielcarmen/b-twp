import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import { useCategoryStore } from './category'
import Swal from 'sweetalert2'

export const usePostsStore = defineStore(
  'posts',
  () => {
    const posts = ref({})

    async function getPostsByCat(idCat) {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts?categories=${idCat}`)

        if (!response.ok) {
          throw new Error('Data not found')
        }
        posts.value = await response.json()
      } catch (error) {
        console.log(error)
      }
    }

    async function getPosts() {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts?per_page=100`)

        if (!response.ok) {
          throw new Error('Data not found')
        }
        posts.value = {}
        const unOrderedPosts = await response.json()

        unOrderedPosts.forEach((post) => {
          const idCat = post.categories[0]
          if (idCat in posts.value) {
            posts.value[idCat].push(post)
          } else {
            posts.value[idCat] = [post]
          }
        })
      } catch (error) {
        console.log(error)
      }
    }
    async function createPost(post, idCat) {
      const toast = useToast()
      try {
        console.log(posts.value)
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts`, {
          method: 'POST',
          body: JSON.stringify({
            title: post.title.toString(),
            content: post.content.toString(),
            categories: idCat,
            status: 'publish',
          }),
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
          },
        })

        if (response.status == '400') {
          toast.error('Bad request. Check your parameters')
          throw new Error(' Invalid query ')
        } else if (response.status == '500') {
          toast.error('Could not create your post')
          throw new Error('  Could not create ressource  ')
        } else if (response.status == '201') {
          const newPost = await response.json()
          if (posts.value[idCat]) {
            posts.value[idCat].unshift(newPost)
          } else {
            posts.value[idCat] = [newPost]
          }
          const categoryStore = useCategoryStore()
          await categoryStore.getCategories()
          toast.success('Post created successfully!')
        }
      } catch (error) {
        console.log(error)
      }
    }

    async function updatePost(post, idCat) {
      const toast = useToast()
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts/${post.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            title: post.title.toString(),
            content: post.content.toString(),
            categories: post.categoryId,
            status: 'publish',
          }),
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
          },
        })

        if (response.status == '400') {
          toast.error('Bad request. Check your parameters')
          throw new Error(' Invalid query ')
        } else if (response.status == '500') {
          toast.error('Could not update your post')
          throw new Error('  Could not update ressource  ')
        } else if (response.status == '200') {
          if (post.categoryId == idCat) {
            const index = posts.value[idCat].findIndex((oldPost) => oldPost.id == post.id)
            posts.value[idCat][index] = await response.json()
          } else {
            posts.value[idCat] = posts.value[idCat].filter((oldPost) => oldPost.id != post.id)
            posts.value[post.categoryId].unshift(await response.json())
          }
          toast.success('Post updated successfully!')
          const categoryStore = useCategoryStore()
          await categoryStore.getCategories()
        }
      } catch (error) {
        console.log(error)
      }
    }

    async function deletePost(id, idCat) {
      Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
      }).then(async (result) => {
        if (result.isConfirmed) {
          const toast = useToast()
          try {
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts/${id}`, {
              method: 'DELETE',
              body: JSON.stringify({
                id: id,
                force: 'true',
              }),
              headers: {
                'Content-type': 'application/json; charset=UTF-8',
                Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
              },
            })

            if (response.status == '400') {
              toast.error('Bad request. Check your parameters')
              throw new Error(' Invalid query ')
            } else if (response.status == '500') {
              toast.error('Could not delete post')
              throw new Error('  Could not delete ressource  ')
            } else if (response.status == '200') {
              posts.value[idCat] = posts.value[idCat].filter((post) => post.id != id)
              toast.success('Post deleted successfully')

              const categoryStore = useCategoryStore()
              await categoryStore.getCategories()
            }
          } catch (error) {
            console.log(error)
          }
        }
      })
    }

    return { posts, getPostsByCat, getPosts, createPost, updatePost, deletePost }
  },
  {
    persist: true,
  },
)
