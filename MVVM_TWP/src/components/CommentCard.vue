<script setup>
import Swal from 'sweetalert2';
import {ref} from "vue";
const props = defineProps({
  comment: {
    type: Object,
    required: true
  }
})

const isEditing = ref(false)
const emits = defineEmits()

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
  emits('delete-comment', props.comment.id)
}

function updateComment(){
  emits('update-comment', props.comment)
}

</script>

<template>
  <div class="bg-white py-2 px-8">
    <hr class="h-px my-0 bg-gray-200 border-0 ">
    <div class="flex flex-row gap-2 items-center">
      <div class="flex flex-row bg-blue-400 h-7 w-7 rounded-full max-w-7 text-white font-semibold items-center justify-center">
        {{ props.comment.author_name[0] }}
      </div>
      <div class="w-full">
        <div class="flex flex-row justify-between pt-2">
          <div class="flex flex-row gap-2 items-center justify-start min-w-max">
            <p class="text-xs font-bold">{{ props.comment.author_name }}</p>
            <p> • </p>
            <p class="text-xs text-gray-600">{{ dateInterval(props.comment.date) }}</p>
          </div>
          <div class="flex w-full justify-end">
            <button class="p-1 border-1 border-gray-300 bg-white rounded-3xl font-bold" @click="deleteComment">
              <img width="12" src="@/assets/icons/trash.png" alt="delete an comment">
            </button>
          </div>
        </div>
        <div class="flex text-sm" v-html="props.comment.content.rendered">
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
