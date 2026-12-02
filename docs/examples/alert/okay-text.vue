<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Okay text">
                <n-input v-model="binds.okayText" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="open">Show alert</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
export default {

    data()
    {
        return {
            binds: {
                okayText: 'Got it',
            },
        };
    },

    methods: {

        open()
        {
            const options = {
                text: 'Your changes were saved.', okayText: this.binds.okayText,
            };

            this.Alert.make(options, 'success');
        },

    },

};
</script>