<script setup>
import Swal from 'sweetalert2';
import {ref} from "vue";
import {useCommentStore} from "@/stores/comments.js";
const commentStore = useCommentStore()

const props = defineProps({
  comment: {
    type: Object,
    required: true
  }
})

const isEditing = ref(false)
const commentContent = ref(commentStore.reformatedContent(props.comment))
const emit = defineEmits()

function formatDate(commentDate) {
  const date = new Date(commentDate)
  const dayName = date.toLocaleDateString("en-US", { weekday: 'long' });
  const monthName = date.toLocaleDateString("en-US", { month: 'long' });
  return `${dayName}, ${monthName} ${date.getDate()} ${date.getFullYear()} at ${date.getHours()}:${date.getUTCMinutes() < 10 ? "0" + date.getUTCMinutes() : date.getUTCMinutes()}`
}

function dateInterval(commentDate){
  const today = new Date();
  const dateToEvaluate = new Date(commentDate);
  const diffMs = (today - dateToEvaluate);
  const diffDays = Math.floor(diffMs / 86400000);
  const diffHrs = Math.floor((diffMs % 86400000) / 3600000);
  const diffMins = Math.round(((diffMs % 86400000) % 3600000) / 60000);

  let formattedDate = "";
  if ( diffDays > 0){
    formattedDate += diffDays + " days "
  }
  if ( diffHrs > 0){
    formattedDate += diffHrs + " hours "
  }
  if ( diffMins > 0){
    formattedDate += diffMins + " minutes"
  }
  formattedDate += " ago"
  return formattedDate
}

function deleteComment(){
  emit('delete-comment', props.comment.id)
}

function editComment(){
  emit('update-comment', {
    content: commentContent.value,
    id: props.comment.id
  })
}

function startEdition(){
  isEditing.value = true
  commentStore.actualComment = props.comment
}

function stopEdition(){
  isEditing.value = false
  commentStore.actualComment = null
}

</script>

<template>
  <div class="bg-white py-2 px-8">
    <hr class="h-px my-0 bg-gray-200 border-0">
    <div class="flex flex-row gap-2 items-center">
      <div v-if="!isEditing || commentStore.actualComment !== props.comment" class="w-full">
        <div class="flex flex-row justify-between py-2">
          <div class="flex flex-row gap-2 items-center justify-start min-w-max">
            <div class="flex flex-row bg-blue-400 h-7 w-7 rounded-full max-w-7 text-white font-semibold items-center justify-center">
              {{ props.comment.author_name[0] }}
            </div>
            <p class="text-xs font-bold">{{ props.comment.author_name }}</p>
            <p> • </p>
            <p class="text-xs text-gray-600">{{ dateInterval(props.comment.date) }}</p>
          </div>
          <div class="flex w-full justify-end gap-2">
            <button class="p-1 border-0 border-gray-300 bg-white rounded-full font-bold" @click="startEdition">
              <img width="12" height="12" src="@/assets/icons/edit.png" alt="edit an comment">
            </button>
            <button class="p-1 border-0 border-gray-300 bg-white rounded-full font-bold" @click="deleteComment">
              <img width="14" height="12" src="@/assets/icons/trash.png" alt="delete an comment">
            </button>
          </div>
        </div>
        <div class="flex text-sm text-justify pl-6">
          {{ commentStore.reformatedContent(props.comment) }}
        </div>
      </div>
      <div v-else class="w-full">
        <form class="flex flex-col p-2 gap-2 w-full">
          <textarea class="outline-1 outline-blue-400 rounded-md p-2" placeholder="Write your comment here..." v-model="commentContent"></textarea>
          <div class="flex flex-row gap-2 justify-between">
            <button class="bg-blue-500 rounded-md py-1 px-2 text-white min-w-min font-bold disabled:bg-gray-500" @click.prevent="editComment"
                    :disabled="commentContent.trim().length === 0">
              Update comment
            </button>
            <button class="px-2 " @click.prevent="stopEdition">
              <img width="12" src="@/assets/icons/cross.png" height="12">
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
