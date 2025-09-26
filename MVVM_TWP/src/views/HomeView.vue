<template>
    <main class="w-full ">
        <header class="w-full bg-white/40 absolute h-20 top-0">
            <div class="mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex h-16 items-center justify-between">
                    <div class="flex-1 md:flex md:items-center md:gap-12">
                        <a class="block text-teal-600" href="#">
                            <span class="sr-only">Home</span>
                            <img src="/src/assets/logo.png" class="h-15 rounded-full" alt="" />
                        </a>
                    </div>

                    <div class="md:flex md:items-center md:gap-12">
                        <div class="hidden md:relative md:block">
                            <button type="button"
                                class="overflow-hidden rounded-full border border-gray-300 shadow-inner">
                                <span class="sr-only">Toggle dashboard menu</span>

                                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                    alt="" class="size-10 object-cover" />
                            </button>

                            <div class="hidden absolute end-0 z-10 mt-0.5 w-56 divide-y divide-gray-100 rounded-md border border-gray-100 bg-white shadow-lg"
                                role="menu">
                                <div class="p-2">
                                    <a href="#"
                                        class="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                                        role="menuitem">
                                        My profile
                                    </a>

                                    <a href="#"
                                        class="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                                        role="menuitem">
                                        Billing summary
                                    </a>

                                    <a href="#"
                                        class="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                                        role="menuitem">
                                        Team settings
                                    </a>
                                </div>

                                <div class="p-2">
                                    <form method="POST" action="#">
                                        <button type="submit"
                                            class="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                                            role="menuitem">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                stroke-width="1.5" stroke="currentColor" class="size-4">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                                            </svg>

                                            Logout
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <div class="block md:hidden">
                            <button class="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75">
                                <svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>

        <div class="flex items-start space-x-4 mt-25 mr-10 px-10">
            <div class="category" v-for="(category, index) in storeCategory.categories" :key="category.id">
                <Category :category_props="category" :color="getColor(index)" />
            </div>
            <div class="addButton !bg-white/90 !w-[250px] shrink-0 py-4 px-7 rounded-xl right-10 text-base">
                <button v-if="!isShow" @click="isShow = true"><i class="fa-solid fa-plus font-medium mr-3"></i> <span>Add new list</span></button>
                <div class="" v-if="isShow">
                    <form @submit.prevent="handleCategories()">
                        <input type="text" v-model="form.name"
                            class="border-3 my-2 border-cyan-600 rounded-lg outline-none !text-lg w-full py-1.5 px-3 text-gray-900 focus:outline-none sm:text-sm/6" />
                        <div class=" flex justify-between items-center">
                            <button type="submit"
                                class="bg-cyan-600 w-auto text-white px-5 py-1 rounded-lg disabled:bg-gray-500"
                                :disabled="form.name.trim().length === 0">Add</button>
                            <button @click="isShow = false" type="reset"><i
                                    class="fa-solid fa-circle-xmark text-gray-900 text-2xl"></i></button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </main>
</template>

<script setup>
import Category from '@/components/Category.vue'
import { useCategoryStore } from '@/stores/category'
import { usePostsStore } from '../stores/posts';
import { onMounted, ref } from 'vue'

const postsStore = usePostsStore()
const storeCategory = useCategoryStore()

const isShow = ref(false)

const form = ref({
    name: '',
})

onMounted(() => {
    storeCategory.getCategories()
    postsStore.getPosts();
    
})

const handleCategories = async () => {
    const dataCategory = {
        name: form.value.name,
    }
    await storeCategory.addCategories(dataCategory)

    form.value = { id: null, name: '' }
    isShow.value = false
}
const getColor = (index) => {
    if (index === 0) {
        return {
            border: 'border-orange-500',
            bg: 'bg-orange-600',
            text: 'text-orange-600',
        }
    }

    return {
        border: 'border-gray-300',
        bg: 'bg-[#1B9394]',
        text: 'text-gray-600',
    }
}

// }
</script>
