<template>
    <PButton
        :icon="icon"
        :severity="severity"
        :text="text"
        @click="Click"
    />
</template>

<script setup>
defineProps({
    icon: {
        type: String,
        required: true,
    },
    severity: {
        type: String,
        default: 'secondary',
    },
    text: {
        type: Boolean,
        default: true,
    },
    onClick: {
        type: Function,
        required: true,
    },
});

function Click(event) {
    console.log('asdasd');
    if (typeof onClick === 'function') {
        Click(event);
    }
}
</script>
