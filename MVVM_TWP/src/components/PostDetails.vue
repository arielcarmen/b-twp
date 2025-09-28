<template>
<div class=" flex flex-col gap-3 bg-gray-100 p-2 rounded-lg">
  <button
    @click="closeModal"
          class=" right-0 text-gray-700 bg-transparent hover:bg-gray-200 hover:text-gray-200 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
          data-modal-toggle="crud-modal">
    <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
         viewBox="0 0 14 14">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
    </svg>
    <span class="sr-only">Cancel</span>
  </button>
  <div class="flex flex-col w-full m-auto justify-center z-50">
    <div class="bg-white w-full shadow-sm rounded-xl">
      <div v-if="!editable" class="rounded-xl p-4 space-y-5 w-full border-l-4 border-blue-700">
        <h3 class="bg-blue-700 rounded-full px-3 w-40 text-center text-white">
          {{ categoryName }}
        </h3>
        <h1 class=" text-left font-bold text-2xl">
          {{ post.title }}
        </h1>
        <div class="flex flex-row gap-2 items-center justify-start min-w-max">
          <div class="flex flex-row bg-blue-400 h-7 w-7 rounded-full max-w-7 text-white font-semibold items-center justify-center">
            {{ 'a' }}
          </div>
          <p class="text-xs font-bold">{{ 'admin' }}</p>
        </div>
        <p class=" text-justify">
          {{ post.content }}
        </p>
        <div class="flex items-center space-x-5">
          <button class=" hover:bg-blue-100 w-40 border rounded-full px-2 border-blue-700 text-blue-500" @click="editable = !editable"> Edit </button>
          <button class=" hover:bg-red-100 w-40 border rounded-full px-2 border-red-700 text-red-500" @click="deletePost()"> Delete </button>
        </div>
      </div>
      <div v-else class="rounded-xl p-4 space-y-5 w-full border-l-4 border-orange-700">

        <select v-model="post.categoryId" class="bg-orange-500 rounded-full py-1 px-3 w-40 text-center text-white"  name="categoryField" id="categoryField">        
            <option   v-for="(category, index) in categoryStore.categories" :key="index" :value="category.id">{{ category.name }}</option>
        </select>
        
        <div class="flex flex-col space-y-2">
          <label for="title" class=" font-semibold text-xl">Title</label>
          <input name="title" type="text" v-model="post.title" class=" border border-gray-500 p-2">
          <label for="content" class="font-semibold text-xl">Content</label>
          <textarea rows="10" name="content" v-model="post.content" class=" border border-gray-500 p-2"></textarea>
        </div>
        <div class="flex items-center space-x-5">
          <button class=" hover:bg-blue-100 w-40 border rounded-full px-2 border-blue-700 text-blue-500" @click="cancel()"> Cancel </button>
          <button :disabled="(post.title.trim().length === 0 || post.content.trim().length === 0)" class=" hover:bg-red-100 w-40 border rounded-full px-2 border-orange-700 text-orange-500 disabled:border-gray-100 disabled:text-gray-400" @click="update()"> Save </button>
        </div>
      </div>
    </div>

  </div>
  <Comments :post-id="props.postId"/>
</div>


</template>

<script setup>
import { onMounted, ref } from 'vue';
import { usePostsStore } from '@/stores/posts';
import Comments from '@/components/Comments.vue'
import { useCategoryStore } from '@/stores/category.js'
const categoryStore = useCategoryStore()
const postsStore = usePostsStore()
const editable = ref(false);
const categoryName = ref("");
const props = defineProps({
    postId: Number,
    categoryId: Number,
    title: String,
    content: String
})

const post = ref({
    id: props.postId,
    title: props.title,
    content: "",
    categoryId: props.categoryId
})



const removeHtmlTag = (withTag) => {
    let regex = /(<([^>]+)>)/ig;
    let withoutTag;
    withoutTag = withTag.replace("&#8217;", "'");
    withoutTag = withoutTag.replace("&#8221;", '"');
    withoutTag = withoutTag.replace(regex, "");
    return withoutTag;
}

onMounted(() => {
    post.value.content = removeHtmlTag(props.content);
    categoryName.value = categoryStore.categories.find(category => category.id == props.categoryId).name    
})

const cancel = () => {
    editable.value = !editable.value;
    post.value.title = props.title;
    post.value.categoryId = props.categoryId
    post.value.content = removeHtmlTag(props.content);

}

const deletePost = () => {
    postsStore.deletePost(props.postId, props.categoryId)
}

const update = () => {
    postsStore.updatePost(post.value, props.categoryId);
    editable.value = !editable.value;
}

const emit = defineEmits({})

const closeModal = () => {
  emit('hide')
}

</script>
