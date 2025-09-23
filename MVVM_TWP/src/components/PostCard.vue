<template>
    <p>
        {{ postId }}
    </p>
    <p>
        {{ title }}
    </p>
    <p>
        <span v-html="content"></span>
    </p>
    
</template>

<script setup>

defineProps({
    postId: Number,
    title: String,    
    content: String
})

</script>