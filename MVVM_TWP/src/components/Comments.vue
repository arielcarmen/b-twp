<script setup>
import {computed, onMounted} from "vue";
import {useCommentStore} from "@/stores/comments.js";
import Swal from "sweetalert2";
import {useToast} from "vue-toastification";
import CommentCard from "@/components/CommentCard.vue";
import chevronRight from '@/assets/icons/chevron-right.png'
import chevronBottom from '@/assets/icons/chevron-bottom.png'

const store = useCommentStore()
const toast = useToast()
const props = defineProps(
  {
    postId: {
      type: Number,
      required: true
    }
  }
)

onMounted(() => {
  store.getCommentsByPost(props.postId)
})

function addComment(){
  if (store.commentContent.trim().length > 0){
    let comment = {
      content: store.commentContent,
      post: props.postId
    }
    store.addComment(comment)
  } else {
    toast.error("Empty comment !")
  }
}

const deleteAlert = (commentId) => {
  Swal.fire({
    title: "Are you sure?",
    text: `This comment will be deleted forever !`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      store.deleteComment(commentId)
    }
  });
}

function toggleComments(){
  store.showComments = !store.showComments
}

const chevronSrc = computed(() => {
  return store.showComments
    ? chevronBottom
    : chevronRight
})

</script>

<template>
  <div class="pb-4">
    <div class="flex flex-row p-2 gap-2">
      <button class="p-1 border-1 border-gray-300 bg-white rounded-3xl font-bold" @click="toggleComments">
        <img width="12" :src="chevronSrc" alt="toggle-comments-icon">
      </button>
      <p>{{ store.comments.length }} comments</p>
    </div>
    <Transition name="fade">
      <div v-if="store.showComments">
        <div v-if="store.comments.length === 0">
          <p class="text-2xl text-gray-600 text-center p-2">No comment posted... </p>
        </div>
        <div v-else class="bg-gray-500">
          <div v-for="com in store.comments" :key="com.id">
            <CommentCard :comment=com @delete-comment="deleteAlert"/>
          </div>
        </div>
      </div>
    </Transition>
    <form class="px-8 flex flex-col justify-start gap-4 mt-3">
      <textarea v-model="store.commentContent" name="comment" id="comment" type="text"  placeholder="Write comment here..." rows="5" class="outline-blue-400 outline-1 rounded-md p-2"></textarea>
      <button class="bg-blue-500 rounded-md py-1 px-2 text-white max-w-min font-bold disabled:bg-gray-500" @click.prevent="addComment"
      :disabled="store.commentContent.trim().length === 0">
        Comment
      </button>
    </form>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
}
</style>
