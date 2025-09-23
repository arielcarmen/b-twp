<script setup>

import { usePostsStore } from './stores/posts';
import PostCard from './components/PostCard.vue';
import { onMounted, ref } from 'vue';
const postsStore = usePostsStore()
const title = ref("");
const content = ref("");


onMounted(async() => {
    postsStore.idCat = 1;
    await postsStore.getPostsByCat();
    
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

const deletePost = async () => {

    await postsStore.deletePost(31)    
}

</script>


<template>
    <div>
        <h3> Ajouter un post</h3>
        <label for="title">Titre</label>
        <input type="text" name="title" id="title" v-model="title">
        <label for="content">Contenu</label>
        <textarea name="content" id="content" v-model="content"></textarea>
        <button @click="addPost"> Enregistrer </button>
        <button @click="deletePost">Delete post</button>
    </div>
    <div v-for="post in postsStore.posts" :key="post.id">
        <PostCard :title="post.title.rendered" :postId="post.id" :content="post.content.rendered" />
    </div>
</template>
