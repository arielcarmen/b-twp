<template>
<div class="flex flex-col bg-[#F9FAFB]  m-auto justify-center z-50">
    <div class="bg-white w-full shadow-lg rounded-xl">
        <div v-if="!editable" class="rounded-xl p-4 space-y-5 w-full border-l-4 border-blue-700">
            
            <h3 class="bg-blue-700 rounded-full px-3 w-40 text-center text-white">
                Category name
            </h3>
            <h1 class=" text-left font-bold text-2xl">
                {{ post.title }}
            </h1>
            <div class="flex items-center space-x-4">
                <div class="rounded-full bg-blue-700 px-2 text-white">A</div>
                <span>time</span>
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
            

            <h3 class="bg-orange-500 rounded-full px-3 w-40 text-center text-white">
                Category name
            </h3>                                                                  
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
    <div>
    
    </div>
</div>


</template>

<script setup>
import { onMounted, ref } from 'vue';
import { usePostsStore } from '@/stores/posts';

const postsStore = usePostsStore()
const editable = ref(false);
const props = defineProps({
    postId: Number,
    categoryId: Number,
    title: String,
    content: String
})

const post = ref({
    id: props.postId,
    title: props.title,
    content: ""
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
})

const cancel = () => {
    editable.value = !editable.value;
    post.value.title = props.title;
    post.value.content = removeHtmlTag(props.content);

}

const deletePost = () => {
    postsStore.deletePost(props.postId, props.categoryId)
    
    

}

const update = () => {
    postsStore.updatePost(post.value, props.categoryId); 
    editable.value = !editable.value;    
}

</script>