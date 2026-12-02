<template>
    <div class="demo-display">
        <div class="demo-row">
            <n-input v-model="name" placeholder="Your name" style="flex: 1" />
            <n-button type="primary" @click="greet">Say hello</n-button>
        </div>
    </div>
</template>

<script>
export default {

    data()
    {
        return {
            name: '',
        };
    },

    methods: {

        greet()
        {
            this.Notify.make(`Hello ${this.name || 'there'}!`, 'success');
        },

    },

};
</script>