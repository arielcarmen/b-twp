<template>
    <button @click="showPostForm = true"> aDD POST</button>
    <div v-for="post in postsStore.posts[4]" :key="post.id" class=" bg-amber-200">
        <PostCard v-if="post.id" :categoryId="4" :title="post.title.rendered" :postId="post.id" :content="post.content.rendered" />
        <br> <br>
        <!-- <PostDetails :postId="post.id" :categoryId=4 :title="post.title.rendered" :content="post.content.rendered" /> -->
        <br /><br />
    </div>
    <div v-if="showPostForm" id="dialog"
        class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
        <div
            class="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in">
        </div>

        <div tabindex="0"
            class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div
                class="relative transform overflow-hidden rounded-xl bg-white  shadow-xl outline  outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">

                <button @click="showPostForm = false"
                    class=" absolute right-0 text-gray-700 bg-transparent hover:bg-gray-200 hover:text-gray-200 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-toggle="crud-modal">
                    <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 14 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                    </svg>
                    <span class="sr-only">Cancel</span>
                </button>
                <PostForm :categoryId="4" @addPost="showPostForm = false" @cancel="showPostForm = false" />

            </div>
        </div>
    </div>
    
</template>


<script setup>

import { usePostsStore } from '../stores/posts';
import PostForm from '@/components/PostForm.vue';
import PostCard from '@/components/PostCard.vue';
import { onMounted, ref } from 'vue';

const postsStore = usePostsStore()
const showPostForm = ref(false)


onMounted(() => {
    postsStore.getPosts();
}
)




</script>