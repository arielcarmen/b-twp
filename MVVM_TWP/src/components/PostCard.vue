<template>


    <div v-if="!editable">
        <p>
            {{ post.title }}
        </p>

        <p class="fifty-chars">
            {{ post.content }}
        </p>
        <button @click="editable = !editable"> Edit </button>
        <button @click="postsStore.deletePost(postId, categoryId)"> Delete </button>
    </div>
    <div v-else>
        <input type="text" v-model="post.title"><br>
        <input type="text" v-model="post.content"><br>
        <button @click="cancel()"> Annuler </button>
        <button @click="update()"> Enregistrer </button>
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

const update = () => {
    postsStore.updatePost(post.value, props.categoryId); 
    editable.value = !editable.value;
}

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