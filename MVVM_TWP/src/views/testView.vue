<template>
    <div>
        <h3> Ajouter un post</h3>
        <label for="title">Titre</label>
        <input type="text" name="title" id="title" v-model="title">
        <label for="content">Contenu</label>
        <textarea name="content" id="content" v-model="content"></textarea>
        <button @click="addPost"> Enregistrer </button>
        <button>Delete post</button>
    </div>
    <div v-for="post in postsStore.posts[4]" :key="post.id">
        <PostCard :categoryId="4" :title="post.title.rendered" :postId="post.id" :content="post.content.rendered" /><br/><br/>  
    </div>
</template>


<script setup>

import { usePostsStore } from '../stores/posts';
import PostCard from '../components/PostCard.vue';
import { onMounted, ref } from 'vue';
const postsStore = usePostsStore()
const title = ref("");
const content = ref("");


onMounted(async() => {    
    await postsStore.getPosts();    
    
}
)


const addPost = async () => {

    await postsStore.createPost({
        title: title.value,
        content: content.value
    })
    title.value = "";
    content.value = "";    
}

const updatePost = async () => {

    await postsStore.updatePost({
        id : 1,
        title: title.value,
        content: content.value
    })
    title.value = "";
    content.value = "";    
}


</script>