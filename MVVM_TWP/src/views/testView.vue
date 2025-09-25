<template>
    <div>
        <h3> Ajouter un post</h3>
        <label for="title">Titre</label>
        <input type="text" name="title" id="title" v-model="post.title">
        <label for="content">Contenu</label>
        <textarea name="content" id="content" v-model="post.content"></textarea>
        <button @click="cancel()"> Annuler </button>
        <button @click="addPost()"> Enregistrer </button><br><br>
    </div>
    <div v-for="post in postsStore.posts[4]" :key="post.id">
        <!-- <PostCard :categoryId="4" :title="post.title.rendered" :postId="post.id" :content="post.content.rendered" /> <br> <br> -->
        <PostDetails :postId="111" :categoryId=4 :title="post.title.rendered" :content="post.content.rendered" />
        <br /><br />
    </div>
</template>


<script setup>

import { usePostsStore } from '../stores/posts';
import PostCard from '../components/PostCard.vue';
import { onMounted, ref } from 'vue';
import PostDetails from '@/components/PostDetails.vue';

const postsStore = usePostsStore()
const post = ref({
    title: "",
    content: ""
})


onMounted(() => {
    postsStore.getPosts();       
}
)

const cancel = () => {
    post.value.title = "";
    post.value.content = "";

}

const addPost = () => {
    postsStore.createPost(post.value, 4);
    post.value.title = "";
    post.value.content = "";
}


</script>