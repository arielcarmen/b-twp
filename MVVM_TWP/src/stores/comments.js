import {defineStore} from "pinia";
import {ref} from "vue";
import {useToast} from "vue-toastification";

const toast = useToast()
export const useCommentStore = defineStore('comment', () =>{
  const comments = ref([]);
  const actualComment = ref(null)
  const commentContent = ref('')
  const isLoading = ref(false);
  const isEditing = ref(false)
  const showComments = ref(true)

  async function getComments(){
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments?per_page=100`);
      if (!response.ok){
        throw new Error("Cannot fetch comments")
      }
      comments.value = await response.json();
    } catch (e) {
      console.log(e.message)
    }
  }

  async function getCommentsByPost(postId){
    try {
      isLoading.value = true
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments?post=${postId}&per_page=100`);
      if (!response.ok){
        throw new Error("Cannot fetch comments")
      }
      comments.value = await response.json();
    } catch (e) {
      console.log(e.message)
    } finally {
      isLoading.value = false
    }
  }

  async function addComment(comment){
    let commentToAdd = JSON.stringify(comment)
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
        body: commentToAdd,
      })
      if (!response.ok){
        if (response.status === 409) {
          toast.error("You already said this !")
        } else {
          throw new Error("Cannot create comment")
        }
      } else {
        let newComment = await response.json();
        comments.value.unshift(newComment);
        commentContent.value = ""
        toast.success("Comment posted !")
      }
    } catch (e) {
      toast.error("Cannot post your comment. Check your internet connexion...")
      console.log(e.message)
    }
  }

  async function updateComment(comment){
    let commentToUpdate = JSON.stringify(
      comment
    )
    try {
      isEditing.value = true
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/comments/${comment.id}`, {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`
        },
        body: commentToUpdate,
      })
      if (!response.ok){
        if ( response.status === 404 ){
          toast.error("Cannot find your comment")
        } else {
          throw new Error("Cannot update comment")
        }
      } else {
        let updatedComment = await response.json();
        toast.success("Your comment has been updated")
        actualComment.value = null
        for (let i = 0; i < comments.value.length; i++) {
          if (comments.value[i].id === updatedComment.id){
            comments.value.splice(i, 1, updatedComment)
          }
        }
      }
    } catch (e) {
      toast.error("Cannot update comment. Check your internet connexion...")
      console.log(e.message)
    } finally {
      isEditing.value = false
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
        if ( response.status === 404 ){
          toast.error("Cannot find your comment !")
        } else if ( response.status === 410 ){
          toast.error("This comment has already been deleted !")
        } else {
          throw new Error("An error occured during deletion")
        }
      } else {
        comments.value = comments.value.filter(comment => comment.id !== commentId)
        toast.success("Comment deleted !")
      }
    } catch (e) {
      toast.error("Cannot delete comment. Check your internet connexion...")
      console.log(e.message)
    }
  }

  function reformatedContent(comment){
    return comment.content.rendered.replace(/<[^>]*>?/gm, '')
  }

  return { comments, actualComment, commentContent, isLoading, isEditing, showComments, getComments, addComment, updateComment, deleteComment, getCommentsByPost, reformatedContent }
}, {
    persist: true,
  },
)
