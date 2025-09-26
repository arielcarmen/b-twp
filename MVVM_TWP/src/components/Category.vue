<template>
    <div class="bg-[#F1F2F4] rounded-2xl text-[#292a2e]">
        <div class="p-2 w-[250px] space-y-3 ">
            <div class="title flex justify-between items-center rounded-xl p-4 py-2 font-bold">
                <div class="w-full flex justify-between items-center text-lg " v-show="!isShow">
                    <h2 class="text-base first-letter:uppercase">{{ props.category_props.name }}</h2>
                    <!-- <span
            :class="['rounded-full px-3 text-center text-xl', props.color?.bg, props.color?.text]"
            >{{ count }}</span
          > -->
                    <div class="flex space-x-3 text-sm ">
                        <i class="fa-regular fa-pen-to-square" @click="isShow = true"></i>
                        <i class="fa-solid fa-trash hover:text-red-500" @click="deleteCategory(id)"></i>
                    </div>
                </div>

                <div class="" v-if="isShow">
                    <form @submit.prevent="updateCategory(id)">
                        <input type="text" v-model="form.name"
                            class="border border-cyan-600 rounded-lg outline-none !text-lg w-full py-1.5 px-3 text-gray-900 focus:outline-none sm:text-sm/6" />
                    </form>
                </div>
            </div>

            <div class="h-[1px] bg-black/10"></div>
            <div :class="[
                'before-post bg-[#1B9394] h-20 rounded-xl flex items-center justify-center text-xl font-bold text-white space-x-3',
                props.color?.bg,
            ]">
                <h2 class="first-letter:uppercase">{{ props.category_props.name }}</h2>
                <span class="rounded-full bg-white/20 px-2 text-sm">{{ props.category_props.count }}</span>
            </div>
            <div class="max-h-[300px] space-y-3 overflow-y-auto">

                <div class="card " v-for="post in postsStore.posts[id]" :key="post.id">
                    <PostCard :categoryId="id" :title="post.title.rendered" :postId="post.id"
                        :content="post.content.rendered" />
                </div>
            </div>
            <button @click="showPostForm = true" class="addButton w-full text-center p-3 rounded-xl text-sm space-x-3">
                <i class="fa-solid fa-plus font-black"></i><span>Add new post</span>
            </button>
        </div>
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
                <PostForm :categoryId="id" @addPost="showPostForm = false" @cancel="showPostForm = false" />

            </div>
        </div>
    </div>

</template>
<style>
.before-post:first-of-type {
    background-color: #fc590e !important;
}

.before-post:nth-of-type(2n) {
    background-color: #1b9394;
}

.before-post:last-of-type {
    background-color: #fc590e !important;
}
</style>

<script setup>
import { useCategoryStore } from '@/stores/category'
import { usePostsStore } from '../stores/posts';
import { ref } from 'vue'
import PostCard from './PostCard.vue';
import PostForm from '@/components/PostForm.vue';
import Swal from 'sweetalert2'
import draggable from 'vuedraggable';

const showPostForm = ref(false)



const props = defineProps({
    category_props: Object,
    color: Object,
})
const isShow = ref(false)
const postsStore = usePostsStore()

const id = props.category_props.id
const count = props.category_props.count

console.log(props.category_props)



const storeCategory = useCategoryStore()

const form = ref({
    name: props.category_props.name,
})

const updateCategory = (id) => {
    const dataCategory = {
        name: form.value.name,
    }
    storeCategory.updateCategories(id, dataCategory)
    form.value = { id: null, name: '' }
    isShow.value = false
}

const deleteCategory = async (id) => {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
        if (result.isConfirmed) {
            storeCategory.deleteCategories(id)            
        }
    })
}
</script>
