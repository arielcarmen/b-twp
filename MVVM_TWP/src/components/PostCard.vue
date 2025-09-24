<template>
    <p :contenteditable="editable">
        {{ title }}
    </p>
    
    <p class="fifty-chars" :contenteditable="editable">
       {{ plainContent }}
    </p>

    <div v-if="!editable">
        <button @click="editable = !editable"> Edit </button>
        <button @click="postsStore.deletePost(postId, categoryId)"> Delete </button>
    </div>
    <div v-else>
        <button @click="editable = !editable"> Annuler </button>
        <button @click="{postsStore.updatePost(postId, categoryId); editable = !editable }"> Enregistrer </button>
    </div>
    
    
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { usePostsStore } from '@/stores/posts';

const postsStore = usePostsStore()
const plainContent = ref("")
const editable = ref(false);

const props = defineProps({
    postId: Number,
    categoryId: Number,
    title: String,    
    content: String
})



onMounted(() => {
    let regex = /(<([^>]+)>)/ig;
    plainContent.value = props.content.replace("&#8217;", "'")
    plainContent.value = plainContent.value.replace("&#8221;", '"')
    plainContent.value = plainContent.value.replace(regex, "")
})


</script>

<style>

.fifty-chars {
    width: 30ch;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

p[contenteditable="true"]{
    
    border: solid 1px;    
}

</style>