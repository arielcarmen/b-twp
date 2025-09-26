<template>

    <div class=" group bg-white rounded-2xl flex flex-col space-y-3 w-3/4 m-auto justify-center">
        <button
            class="flex justify-center self-end w-20 rounded-full px-3 transition transform translate-y-8 ease-in-out invisible group-hover:visible bg-red-500 text-white group-hover:translate-y-0"
            @click="postsStore.deletePost(postId, categoryId)"> Delete </button>

        <div @click="showPostDetails = true">

            <div class="space-y-3 p-2">
                <h3 class="font-semibold">
                    {{ props.title }}
                </h3>

                <p class=" line-clamp-3 italic">
                    {{ removeHtmlTag(props.content) }}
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

                <Post-details :category-id="categoryId" :post-id="postId" :title="title" :content="content" @hide="hideModal"/>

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

const hideModal = () => {
  showPostDetails.value = false
}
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
