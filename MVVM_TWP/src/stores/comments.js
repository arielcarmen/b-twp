import {defineStore} from "pinia";
import {ref} from "vue";

export const useCommentStore = defineStore('comment', () =>{
  // const postId = ref(null)
  const comments = ref([]);
  const comment_content = ref(null);

  async function getComments(postId){
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments?post=${postId}`);
      if (!response.ok){
        throw new Error("Cannot fetch comments")
      }
      comments.value = await response.json();
    } catch (e) {
      console.log(e.message)
    }
  }

  async function addComment(postId, commentContent){
    let comment = JSON.stringify({
      content: commentContent,
      post: postId
    })
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
        body: comment,
      })
      if (!response.ok){
        throw new Error("Cannot create comment")
      }
    } catch (e) {
      console.log(e.message)
    }
  }

  async function updateComment(commentId, commentContent){
    let comment = JSON.stringify({
      content: commentContent
    })
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments/${commentId}`, {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
        body: comment,
      })
      if (!response.ok){
        throw new Error("Cannot update comment")
      }
    } catch (e) {
      console.log(e.message)
    }
  }

  async function deleteComment(commentId){
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments/${commentId}`, {
        method: 'delete',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
      })
      if (!response.ok){
        throw new Error("Cannot delete comment")
      }
      await this.getComments()
    } catch (e) {
      console.log(e.message)
    }
  }


  return { comments, comment_content, getComments, addComment, updateComment, deleteComment }
})
