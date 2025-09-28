<template>

    <div class="bg-[#F9FAFB] rounded-xl p-4 space-y-5 w-full border-l-4 border-purple-700">
        <h1 class=" font-semibold text-xl text-left" >Add a post</h1>
        <h3 class="bg-purple-500 rounded-full px-3 w-40 text-center text-white">
            {{ categoryName }}
        </h3>
        <div class="flex flex-col space-y-2">
            <label for="title" class=" text-left font-semibold text-xl">Title</label>
            <input name="title" type="text" v-model="post.title" class=" border border-gray-500 px-4 py-1 rounded-full">
            <label for="content" class="text-left font-semibold text-xl">Content</label>
            <textarea rows="10" name="content" v-model="post.content" class=" rounded-2xl border border-gray-500 p-2"></textarea>
        </div>
        <div class="flex items-center space-x-5">
            <button class=" hover:bg-blue-100 w-40 border rounded-full px-2 border-blue-700 text-blue-500"
                @click="cancel()"> Cancel </button>
            <button :disabled="(post.title.trim().length === 0 || post.content.trim().length === 0)" class=" hover:bg-red-100  w-40 border rounded-full px-2 border-purple-700 text-purple-500 disabled:border-gray-100 disabled:text-gray-400"
                @click="addPost()"> Save </button>
        </div>
    </div>


</template>

<script setup>
import { usePostsStore } from '../stores/posts';
import { useCategoryStore } from '@/stores/category.js'
import { onMounted, ref } from 'vue';

const emit = defineEmits([
    'cancel',
    'addPost',
])

const props = defineProps({
   categoryId: Number 
})
const postsStore = usePostsStore()
const post = ref({
    title: "",
    content: ""
})

const categoryStore = useCategoryStore()
const categoryName = ref("");

onMounted(()=>{
    categoryName.value = categoryStore.categories.find(category => category.id == props.categoryId).name    
})

const cancel = () => {
    post.value.title = "";
    post.value.content = "";
    emit('cancel')    
}


const addPost = () => {
    postsStore.createPost(post.value, props.categoryId);
    post.value.title = "";
    post.value.content = "";
    emit('addPost')
}

</script>