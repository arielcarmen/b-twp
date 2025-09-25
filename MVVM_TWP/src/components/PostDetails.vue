<template>
<div>
    <div>
        <div v-if="!editable">
            
            <h3>
                Category name
            </h3>
            <h1>
                {{ post.title }}
            </h1>
            <div>
                <div>Avatar</div>
                <span>time</span>
            </div>            
            <div>
                <p class="fifty-chars">
                    {{ post.content }}
                </p>
            </div>
            <div>
                <button @click="editable = !editable"> Edit </button>
                <button @click="deletePost()"> Delete </button>
            </div>
        </div>
        <div v-else>
            <div>
                <input type="text" v-model="post.title">
                <textarea v-model="post.content"></textarea>
            </div>
            <div>
                <button @click="cancel()"> Annuler </button>
                <button @click="update()"> Enregistrer </button>
            </div>       
        </div>
    </div>
    <div>
    
    </div>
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

const deletePost = () => {
    postsStore.deletePost(props.postId, props.categoryId)
    
    

}

const update = () => {
    postsStore.updatePost(post.value, props.categoryId); 
    editable.value = !editable.value;
}

</script>