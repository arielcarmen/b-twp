import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePostsStore = defineStore('posts', () => {
  const count = ref(0)
  const posts = ref({})
  

  const doubleCount = computed(() => count.value * 2)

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
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts`)

      if (!response.ok) {
        throw new Error('Data not found')
      }
      const unOrderedPosts = await response.json()
      
      unOrderedPosts.forEach((post) => {    
        const idCat = post.categories[0];  
        if ( idCat in posts.value) {
            posts.value[idCat].push(post);
        }else{
            posts.value[idCat] = [post];
        }       
      })      
    } catch (error) {
      console.log(error)
    }
  }
  async function createPost(post, idCat) {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts`, {
        method: 'POST',
        body: JSON.stringify({
          title: post.title.toString(),
          content: post.content.toString(),
          categories: post.idCat,
          status: 'publish',
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
        },
      })

      if (response.status == '400') {
        throw new Error(' Invalid query ')
      } else if (response.status == '500') {
        throw new Error('  Could not create ressource  ')
      } else if (response.status == '201') {
        /* getPostsByCat() */
        console.log(response)
      }
    } catch (error) {
      console.log(error)
    }
  }

  async function updatePost(post, idCat) {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/posts/${post.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: post.title.toString(),
          content: post.content.toString(),
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
        },
      })

      if (response.status == '400') {
        throw new Error(' Invalid query ')
      } else if (response.status == '500') {
        throw new Error('  Could not create ressource  ')
      } else if (response.status == '201') {
        posts.value[idCat] = posts.value[idCat].filter(post => post.id != id)
        console.log(response)
      }
    } catch (error) {
      console.log(error)
    }
  }

  async function deletePost(id, idCat) {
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
        throw new Error(' Invalid query ')
      } else if (response.status == '500') {
        throw new Error('  Could not create ressource  ')
      } else if (response.status == '200') {
        posts.value[idCat] = posts.value[idCat].filter(post => post.id != id)        
      }
    } catch (error) {
      console.log(error)
    }
  }

  return { posts, doubleCount, getPostsByCat, getPosts, createPost, updatePost, deletePost }
})
