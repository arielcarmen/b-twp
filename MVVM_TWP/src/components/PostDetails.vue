<template>
    <p>
        {{ title }}
    </p>
</template>

<script setup>

defineProps({
    postId: Number,
    title: String,    
    content: String
})

</script>