import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePostsStore = defineStore('posts', () => {
  const count = ref(0);
  const posts = ref([]);
  const idCat = ref("");

  const doubleCount = computed(() => count.value * 2)

  async function getPostsByCat() {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts?categories=${idCat.value}`)

      if (!response.ok) {
        throw new Error('Data not found')
      }
      posts.value = await response.json()
    } catch (error) {
      console.log(error)
    }
  }

  async function createPost(post) {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts`, {
        method: 'POST',
        body: JSON.stringify({
          title: post.title.toString(),
          content: post.content.toString(),
          categories: idCat.value,
          status : "publish"
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'Authorization' : `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
      })

      if (response.status == '400') {
        throw new Error(' Invalid query ')
      } else if (response.status == '500') {
        throw new Error('  Could not create ressource  ')
      } else if (response.status == '201') {
        getPostsByCat()
      }
    } catch (error) {
      console.log(error)
    }
  }

  async function updatePost(post) {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts/${post.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: post.title.toString(),
          content: post.content.toString(),          
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'Authorization' : `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
      })

      if (response.status == '400') {
        throw new Error(' Invalid query ')
      } else if (response.status == '500') {
        throw new Error('  Could not create ressource  ')
      } else if (response.status == '201') {
        getPostsByCat()
      }
    } catch (error) {
      console.log(error)
    }
  }

  async function deletePost(id) {
    try {        
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts/${id}`, {
        method: 'DELETE',
        body: JSON.stringify({
          id: id,
          force: "true",          
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'Authorization' : `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
      })

      if (response.status == '400') {
        throw new Error(' Invalid query ')
      } else if (response.status == '500') {
        throw new Error('  Could not create ressource  ')
      } else if (response.status == '201') {
        getPostsByCat()
      }
    } catch (error) {
      console.log(error)
    }
  }

  return { idCat, posts, doubleCount, getPostsByCat, createPost, updatePost, deletePost }
})
