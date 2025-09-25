<template>

    <div class=" group bg-white rounded-2xl flex flex-col space-y-3 w-3/4 m-auto justify-center">
        <button
            class="flex justify-center self-end w-20 rounded-full px-3 transition transform translate-y-8 ease-in-out invisible group-hover:visible bg-red-500 text-white group-hover:translate-y-0"
            @click="postsStore.deletePost(postId, categoryId)"> Delete </button>

        <div @click="showPostDetails = true">

            <div class="space-y-3 p-2">
                <h3 class="font-semibold">
                    {{ post.title }}
                </h3>

                <p class=" line-clamp-3 italic">
                    {{ post.content }}
                </p>
            </div>
            <div class="flex justify-between p-2">
                <div class="rounded-full bg-blue-700 px-2 text-white">A</div>
                <div>Comments</div>
            </div>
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

<style>
.fifty-chars {
    width: 30ch;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

p[contenteditable="true"] {

    border: solid 1px;
}
</style>