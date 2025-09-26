<template>

    <div class="relative group postit border-2 border-gray-300 w-full p-5 space-y-1 flex flex-col rounded-xl bg-white shadow-sm">
        <button
            class="flex absolute justify-center p-1 self-end  transition transform translate-y-8 ease-in-out invisible group-hover:visible text-sm text-red-500 group-hover:translate-y-0"
            @click="postsStore.deletePost(postId, categoryId)"><i class="fa-solid fa-trash"></i></button>
        <div class="space-y-1" @click="showPostDetails = true">
            <div class="flex justify-between items-center">
                <h3 class="font-medium text-base">{{ props.title }}</h3>
            </div>
            <p class="text-base line-clamp-1 text-gray-500">{{ removeHtmlTag(props.content) }}</p>
        </div>
    </div>


    <div v-if="showPostDetails" id="dialog"
        class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
        <div
            class="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in">
        </div>

        <div tabindex="0"
            class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div
                class="relative transform overflow-hidden rounded-xl bg-gray-800  shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">

                <button @click="showPostDetails = false"
                    class=" absolute right-0 text-gray-700 bg-transparent hover:bg-gray-200 hover:text-gray-200 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-toggle="crud-modal">
                    <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 14 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                    </svg>
                    <span class="sr-only">Cancel</span>
                </button>
                <Post-details :category-id="categoryId" :post-id="postId" :title="title" :content="content" />

            </div>
        </div>
    </div>







</template>

<script setup>
import { onMounted, ref } from 'vue';
import { usePostsStore } from '@/stores/posts';
import PostDetails from './PostDetails.vue';

const postsStore = usePostsStore()
const showPostDetails = ref(false)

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


</script>
